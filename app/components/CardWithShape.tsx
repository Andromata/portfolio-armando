import React, { forwardRef } from "react";
import styles from "./CardWithShape.module.css";
interface CardWithShapeProps extends React.HTMLAttributes<HTMLDivElement> {
  id?: string;
  children: React.ReactNode;
  className?: string;
  shouldClip?: boolean;
}

const CardWithShape = forwardRef<HTMLDivElement, CardWithShapeProps>(
  ({ id, children, className, shouldClip = true, ...rest }, ref) => {
    return (
      <div className={`${className} ${shouldClip ? styles.shapeCard : ""}`} id={id} ref={ref} {...rest}>
        {children}
        <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="custom-clip" clipPathUnits="objectBoundingBox">
            <path d="M0 0L1 0L1 0.822761C0.743182 0.981898 0.333334 1.006464 0 0.998757L0 0Z" />
          </clipPath>
        </defs>
      </svg>
      </div>
    );
  }
);

CardWithShape.displayName = "CardWithShape";

export default CardWithShape;