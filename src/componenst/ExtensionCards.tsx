import ToggleSwitch from "./ToggleSwitch"

export type ExtensionCardType = {
    icon: string,
    title: string,
    description:string,
}

function ExtensionCards(props: ExtensionCardType){
    return(
        <div className="extensioneCard">
            <div className="content">
                <div className="icon">{props.icon}</div>
                <div>
                    <h3>{props.title}</h3>
                    <p>{props.description}</p>
                </div>
            </div>
            <div>
                <button>Remove</button>
                <ToggleSwitch/>
            </div>
        </div>
    )
}
export default ExtensionCards