import { useRef, useState } from "react";
import { GALLERY_IMAGES } from "../gallery";
import Lightbox from "./Lightbox";

export default function ImageGallery() {
  const dialog = useRef();
  const [selectedImage, setSelectedImage] = useState(null);

  const prevButtonDisabled = selectedImage?.id === GALLERY_IMAGES[0].id;
  const nextButtonDisabled =
    selectedImage?.id === GALLERY_IMAGES[GALLERY_IMAGES.length - 1].id;

  function handleNext(id) {
    const currentImageIndex = GALLERY_IMAGES.findIndex(
      (item) => item.id === id
    );

    if (
      currentImageIndex >= 0 &&
      currentImageIndex < GALLERY_IMAGES.length - 1
    ) {
      setSelectedImage(GALLERY_IMAGES[currentImageIndex + 1]);
    }
  }

  function handlePrev(id) {
    const currentImageIndex = GALLERY_IMAGES.findIndex(
      (item) => item.id === id
    );

    if (currentImageIndex >= 0) {
      setSelectedImage(GALLERY_IMAGES[currentImageIndex - 1]);
    }
  }

  function handleOpen(image) {
    setSelectedImage(image);
    setTimeout(() => {
      dialog.current?.open();
    }, 0);
  }

  return (
    <>
      <div className="gallery">
        {GALLERY_IMAGES.map((image) => (
          <div
            key={image.id}
            className="gallery-item"
            onClick={() => handleOpen(image)}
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
