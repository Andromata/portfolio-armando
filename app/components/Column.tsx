import styles from "./Column.module.css";
import Image from "next/image";

const Column = ({ images, columnId }: { images: { src: string, className: string }[], columnId: string }) => {
  // Duplicamos las imágenes para crear el efecto de loop infinito
  const duplicatedImages = [...images, ...images, ...images];
  
  return (
    <div className={styles.column} id={columnId}>
      {duplicatedImages.map((image, index) => (
        <div key={index} className={`${styles.imageContainer} ${image.className}`} id={`${columnId}-image-${index}`}>
          <Image className={styles.image} src={image.src} fill alt="image" />
        </div>
      ))}
    </div>
  )
};

export default Column;