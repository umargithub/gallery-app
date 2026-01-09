import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
import { GALLERY_IMAGES } from "../gallery";

export default function Lightbox({
  ref,
  image,
  handlePrev,
  handleNext,
  prevButtonDisabled,
  nextButtonDisabled,
}) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  return createPortal(
    <dialog ref={dialog} className="lightbox">
      <p className="lightbox-counter">
        {GALLERY_IMAGES.findIndex((img) => img.id === image.id) + 1} of{" "}
        {GALLERY_IMAGES.length}
      </p>
      <div className="lightbox-content">
        <button
          className="lightbox-close"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <img
          src={image.fullSize}
          alt={image.title}
          className="lightbox-image"
        />
        <h2 className="lightbox-title">{image.title}</h2>
        <p className="lightbox-counter">{image.description}</p>
      </div>
      <div className="lightbox-nav">
        <button
          onClick={() => handlePrev(image.id)}
          disabled={prevButtonDisabled}
        >
          Prev
        </button>
        <button
          onClick={() => handleNext(image.id)}
          disabled={nextButtonDisabled}
        >
          Next
        </button>
      </div>
    </dialog>,
    document.getElementById("lightbox")
  );
}
