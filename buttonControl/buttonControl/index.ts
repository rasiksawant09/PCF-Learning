/// <reference types="powerapps-component-framework" />
import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class buttonControl implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        // Add control initialization code
        const button = document.createElement("button");
        button.innerText = "Click Me";
        // let displayValue = `User Name ${context.userSettings.userName} User Id: ${context.userSettings.userId}`;
        // const confirmString = { text: displayValue, title: "Confirmation Dialog Box" };
        // const confrimOptions = { height: 200, width: 400 };
        // button.addEventListener("click", async () => {
        //     //Code for confirmation dialog
        //     // context.navigation.openConfirmDialog(confirmString, confrimOptions).then(function (success) {
        //     //     if (success.confirmed) {
        //     //         console.log("Confirmed");
        //     //     }
        //     //     else {
        //     //         console.log("Not Confirmed");
        //     //     }
        //     // });
            
        // });
        button.addEventListener("click", () => this.handleButtonClick(context));
        container.appendChild(button);
    }

    public async handleButtonClick(context: ComponentFramework.Context<IInputs>) {
        const userRec = await context.webAPI.retrieveRecord("systemuser", context.userSettings.userId, "?$select=internalemailaddress,fullname");
        console.log(userRec.fullname);
        const displayValue = `User Name ${context.userSettings.userName} User Id: ${context.userSettings.userId} User Email: ${userRec.internalemailaddress}`;
        const confirmString = { text: displayValue, title: "Confirmation Dialog Box" };
        const confrimOptions = { height: 200, width: 400 };
        context.navigation.openAlertDialog(confirmString, confrimOptions);
    }


    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Add code to update control view
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {};
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
