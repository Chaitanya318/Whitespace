import { VscArrowRight } from "react-icons/vsc";

function Button({text, color="#4F9CF9", icon={VscArrowRight}}) {
return (
    <button className = {`px-4 py-2 rounded text : white`}>
    {text} <img src={icon} alt="Arrow" />
    </button>
);
}

export default Button;