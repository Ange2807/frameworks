import { useEffect, useState } from 'react'
import type { VisualAsset } from '../types/portfolio'

const VisualAssetCard = ({ asset }: { asset: VisualAsset }) => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <article className="visual-asset-card">
        <header>
          <p className="asset-filename">{asset.fileName}</p>
          <h3>{asset.title}</h3>
        </header>
        <button type="button" className="visual-asset-preview" onClick={() => setIsOpen(true)}>
          {asset.type === 'image' ? (
            <img src={asset.url} alt={asset.title} loading="lazy" />
          ) : (
            <video src={asset.url} controls preload="metadata" />
          )}
        </button>
      </article>

      {isOpen && (
        <div className="visual-lightbox" role="dialog" aria-modal="true" onClick={() => setIsOpen(false)}>
          <div className="visual-lightbox__body" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="visual-lightbox__close" onClick={() => setIsOpen(false)}>
              Cerrar
            </button>
            {asset.type === 'image' ? (
              <img src={asset.url} alt={asset.title} />
            ) : (
              <video src={asset.url} controls autoPlay />
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default VisualAssetCard
