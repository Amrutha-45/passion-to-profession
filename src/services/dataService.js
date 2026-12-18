import { supabase, isSupabaseConfigured } from './supabase'
import { DEMO_JOBS, isJobRecommendedForPassion } from '../utils/jobsData'

function requireSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.')
  }
  return supabase
}

// ============================================================================
// Profiles (Supabase `profiles` table)
// ============================================================================
export async function fetchUserProfile(userId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function ensureStudentProfile(user) {
  const client = requireSupabase()
  const payload = {
    id: user.id,
    user_id: user.id,
    full_name: user.name || 'Student',
    email: user.email || '',
    phone: user.phone || '',
    college_name: user.collegeName || '',
  }
  const { data, error } = await client
    .from('profiles')
    .upsert(payload, { onConflict: 'id' })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function saveUserProfile(user, updates) {
  const client = requireSupabase()
  const payload = {
    id: user.id,
    user_id: user.id,
    full_name: updates.fullName.trim(),
    email: updates.email || user.email || '',
    phone: (updates.phone || '').trim(),
    college_name: (updates.collegeName || '').trim(),
    interests: updates.interests || [],
  }

  const { data, error } = await client
    .from('profiles')
    .upsert(payload, { onConflict: 'id' })
    .select()
    .single()
  if (error) throw error

  const { error: authErr } = await client.auth.updateUser({
    data: {
      full_name: payload.full_name,
      phone: payload.phone,
      college_name: payload.college_name,
    },
  })
  if (authErr) throw authErr

  return data
}

// ============================================================================
// Passion Test Responses, Results & Job Matches
// ============================================================================
export async function fetchLatestPassionResult(userId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('passion_results')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data || null
}

export async function fetchPassionHistory(userId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('passion_results')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function savePassionResult(user, resultSummary, answers) {
  const client = requireSupabase()

  // 1. Store raw test responses in `passion_test_responses`
  const { data: responseRow, error: respErr } = await client
    .from('passion_test_responses')
    .insert({
      user_id: user.id,
      answers,
      question_count: Object.keys(answers).length,
    })
    .select()
    .single()
  if (respErr) throw respErr

  // 2. Store computed passion result in `passion_results`
  const topCategories = resultSummary.topThree.map((c) => c.name)
  const { data: resultRow, error: resErr } = await client
    .from('passion_results')
    .insert({
      user_id: user.id,
      response_id: responseRow.id,
      passion_category: resultSummary.primary.name,
      top_categories: topCategories,
      scores: resultSummary.scoreMap,
      suitable_careers: resultSummary.suitableCareers,
      recommended_roles: resultSummary.recommendedJobRoles,
    })
    .select()
    .single()
  if (resErr) throw resErr

  // 3. Update student's `profiles` row with identified passion & interests
  const { error: profErr } = await client
    .from('profiles')
    .upsert(
      {
        id: user.id,
        user_id: user.id,
        full_name: user.name || 'Student',
        email: user.email || '',
        identified_passion: resultSummary.primary.name,
        interests: topCategories,
      },
      { onConflict: 'id' }
    )
  if (profErr) throw profErr

  // 4. Sync recommended job matches into `job_matches`
  const allJobs = await fetchJobs()
  const matchedJobs = allJobs.filter((job) => isJobRecommendedForPassion(job, resultRow))
  if (matchedJobs.length > 0) {
    const { data: existingMatches, error: existingErr } = await client
      .from('job_matches')
      .select('job_id, is_saved, is_applied, applied_at')
      .eq('user_id', user.id)
    if (existingErr) throw existingErr

    const existingMap = new Map((existingMatches || []).map((m) => [m.job_id, m]))
    const matchRows = matchedJobs.map((job) => {
      const prev = existingMap.get(job.id)
      return {
        user_id: user.id,
        passion_result_id: resultRow.id,
        job_id: job.id,
        job_title: job.title,
        company_name: job.companyName,
        passion_category: resultSummary.primary.name,
        match_reason: `Matches ${resultSummary.primary.name}`,
        is_saved: prev?.is_saved || false,
        is_applied: prev?.is_applied || false,
        applied_at: prev?.applied_at || null,
      }
    })

    const { error: matchErr } = await client
      .from('job_matches')
      .upsert(matchRows, { onConflict: 'user_id,job_id' })
    if (matchErr) throw matchErr
  }

  return { responseRow, resultRow }
}

// ============================================================================
// Jobs Catalog & `job_matches` Interactions (Save / Apply)
// ============================================================================
export async function fetchJobs() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('jobs')
      .select('*, companies(id, name, logo_text)')
      .eq('status', 'open')
      .order('created_at', { ascending: false })

    if (!error && data && data.length > 0) {
      return data.map((j) => ({
        id: j.id,
        category: j.category || 'General',
        companyName: j.companies?.name || 'Employer',
        companyLogoText: j.companies?.logo_text || 'CO',
        title: j.title,
        description: j.description,
        requiredSkills: j.required_skills || [],
        passionSlugs: j.passion_tags || [],
        location: j.location,
        jobType: j.job_type,
        experienceLevel: j.experience_level || 'Entry Level',
        salaryMin: j.salary_min || 0,
        salaryDisplay: j.salary_display,
        isDemo: Boolean(j.is_demo),
      }))
    }
  }

  return DEMO_JOBS
}

export async function fetchJobMatchStates(userId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('job_matches')
    .select('job_id, is_saved, is_applied, passion_category')
    .eq('user_id', userId)
  if (error) throw error

  const savedIds = []
  const appliedIds = []
  const matchedIds = []

  ;(data || []).forEach((row) => {
    matchedIds.push(row.job_id)
    if (row.is_saved) savedIds.push(row.job_id)
    if (row.is_applied) appliedIds.push(row.job_id)
  })

  return { savedIds, appliedIds, matchedIds }
}

export async function toggleSaveJob(user, job, shouldSave, passionCategory = '') {
  const client = requireSupabase()
  const { data: existing, error: fetchErr } = await client
    .from('job_matches')
    .select('is_applied, applied_at')
    .eq('user_id', user.id)
    .eq('job_id', job.id)
    .maybeSingle()
  if (fetchErr) throw fetchErr

  const { error } = await client.from('job_matches').upsert(
    {
      user_id: user.id,
      job_id: job.id,
      job_title: job.title,
      company_name: job.companyName,
      passion_category: passionCategory,
      is_saved: shouldSave,
      is_applied: existing?.is_applied || false,
      applied_at: existing?.applied_at || null,
    },
    { onConflict: 'user_id,job_id' }
  )
  if (error) throw error
}

export async function applyToJob(user, job, passionCategory = '') {
  const client = requireSupabase()
  const { data: existing, error: fetchErr } = await client
    .from('job_matches')
    .select('is_saved, is_applied')
    .eq('user_id', user.id)
    .eq('job_id', job.id)
    .maybeSingle()
  if (fetchErr) throw fetchErr

  if (existing?.is_applied) {
    throw new Error('You have already applied to this job.')
  }

  const { error } = await client.from('job_matches').upsert(
    {
      user_id: user.id,
      job_id: job.id,
      job_title: job.title,
      company_name: job.companyName,
      passion_category: passionCategory,
      is_saved: existing?.is_saved || false,
      is_applied: true,
      applied_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,job_id' }
  )
  if (error) throw error
}
