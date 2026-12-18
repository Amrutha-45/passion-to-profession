export default function OptionIllustration({ imageSrc, alt }) {
  return (
    <div className="option-image-box">
      <img src={imageSrc} alt={alt} className="option-image-box__img" loading="eager" />
    </div>
  )
}
