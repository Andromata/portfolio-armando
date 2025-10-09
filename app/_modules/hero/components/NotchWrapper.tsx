import { Manrope } from "next/font/google";
import styles from './NotchWrapper.module.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

interface NotchWrapperProps {
  children: React.ReactNode;
  goPrev: () => void;
  goNext: () => void;
}

const NotchWrapper = ({ children, goPrev, goNext }: NotchWrapperProps) => {
  return (
    <div id="notch-wrapper" className={`${styles.notchContainer}`} >
      <button className={`${manrope.className} ${styles.notchButton} ${styles.notchLeft}`} onClick={() => goPrev()}> {"<"} </button>
      <button className={`${manrope.className} ${styles.notchButton} ${styles.notchRight}`} onClick={() => goNext()}> {">"} </button>
      {children}
    </div>
  );
};

export default NotchWrapper;