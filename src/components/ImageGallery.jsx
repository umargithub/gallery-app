import { useRef, useState } from "react";
import { GALLERY_IMAGES } from "../gallery";
import Lightbox from "./Lightbox";

export default function ImageGallery() {
  const dialog = useRef();
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const prevButtonDisabled =
    selectedImageIndex === null || selectedImageIndex === 0;
  const nextButtonDisabled =
    selectedImageIndex === null ||
    selectedImageIndex === GALLERY_IMAGES.length - 1;

  const selectedImage =
    selectedImageIndex !== null ? GALLERY_IMAGES[selectedImageIndex] : null;

  function handleNext() {
    if (selectedImageIndex < GALLERY_IMAGES.length - 1) {
      setSelectedImageIndex(
        (prevSelectedImageIndex) => prevSelectedImageIndex + 1
      );
    }
  }

  function handlePrev() {
    if (selectedImageIndex > 0) {
      setSelectedImageIndex(
        (prevSelectedImageIndex) => prevSelectedImageIndex - 1
      );
    }
  }

  function handleOpen(index) {
    setSelectedImageIndex(index);
    setTimeout(() => {
      dialog.current?.open();
    }, 0);
  }

  return (
    <>
      <div className="gallery">
        {GALLERY_IMAGES.map((image, index) => (
          <div
            key={image.id}
            className="gallery-item"
            onClick={() => handleOpen(index)}
          >
            <img src={image.thumbnail} />
            <h2 className="gallery-item-title">{image.title}</h2>
          </div>
        ))}
      </div>
      {selectedImage && (
        <Lightbox
          ref={dialog}
          image={selectedImage}
          handlePrev={handlePrev}
          handleNext={handleNext}
          prevButtonDisabled={prevButtonDisabled}
          nextButtonDisabled={nextButtonDisabled}
        />
      )}
    </>
  );
}
