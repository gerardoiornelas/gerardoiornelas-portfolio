import React from "react"
export interface ImageData {
  publicURL: string
  src: string
  srcSet: string
  width: number
  height: number
}
export function ResponsiveImage({ image, alt, style, imgStyle }: {
  image: ImageData
  alt: string
  style?: React.CSSProperties
  imgStyle?: React.CSSProperties
}) {
  return (
    <div style={{ position: "relative", overflow: "hidden", display: "inline-block", verticalAlign: "top", ...style }}>
      <div style={{ maxWidth: image.width, display: "block" }}>
        <svg aria-hidden="true" focusable="false" width={image.width} height={image.height} viewBox={`0 0 ${image.width} ${image.height}`} style={{ maxWidth: "100%", height: "auto", display: "block", position: "static" }} />
      </div>
      <img src={image.src} srcSet={image.srcSet} sizes={`(min-width: ${image.width}px) ${image.width}px, 100vw`} width={image.width} height={image.height} alt={alt} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", margin: 0, position: "absolute", inset: 0, objectFit: "cover", ...imgStyle }} />
    </div>
  )
}
