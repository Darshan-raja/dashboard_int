/**
 * The Financial component renders a section for financial advice with a title, icon, and content.
 * @returns The Financial component is being returned, which consists of a div with a className of "subgrid-two-item grid-common grid-c8". Inside this div, there are two child elements:
 * 1. A div with a className of "grid-c-title" containing a heading element h3 with the text "Financial Advice" and a button element with a className of "grid-c-title-icon" that includes an
 */
import { iconsImgs } from "../../utils/images"

const Financial = () => {
  return (
    <div className="subgrid-two-item grid-common grid-c8">
        <div className="grid-c-title">
            <h3 className="grid-c-title-text">Financial Advice</h3>
            <button className="grid-c-title-icon">
                <img src={ iconsImgs.plus } />
            </button>
        </div>
        <div className="grid-c8-content">
            <p className="text text-silver-v1">Ipsum dolor sit amet consectetur, adipisicing elit.
                Iste, vitae.....</p>
        </div>
    </div>
  )
}

export default Financial
