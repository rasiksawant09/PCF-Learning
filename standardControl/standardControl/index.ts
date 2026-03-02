/// <reference types="powerapps-component-framework" />
import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class standardControl implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    /**
     * Empty constructor.
     */
    //The below line is use as a reference to the input element created in init method, so that we can access it in other methods like getOutputs or destroy.
    private _inputElement: HTMLInputElement;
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
        console.log("In init");
        // var inputControl = document.createElement("input");
        // inputControl.setAttribute("type", "text");
        // // inputControl.setAttribute("value","Hello World");
        // inputControl.setAttribute("value",context.parameters.sampleProperty.raw || "Hello World");

        // container.appendChild(inputControl);

        //below is the working code for text box control
        this._inputElement = document.createElement("input") as HTMLInputElement;
        this._inputElement.setAttribute("type", "text");
        this._inputElement.setAttribute("value", context.parameters.sampleProperty.raw || "");
        container.appendChild(this._inputElement);
        this._inputElement.addEventListener("input", (event) => {
            notifyOutputChanged(); //notify framework that the output has changed and it should call getOutputs to retrieve the new value
        });
    }


    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Add code to update control view
        console.log("In updateView");
        console.log("To check if code is updated");
        // this._inputElement.setAttribute("value", context.parameters.sampleProperty.raw || "");
        this._inputElement.setAttribute("value", context.parameters.sampleProperty.raw || "");
        // if (this._inputElement) {
        //     this._inputElement.setAttribute("value", context.parameters.sampleProperty.raw || "Hello World");
        // }
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        console.log("In getOutputs");        
        return {
            sampleProperty: this._inputElement ? this._inputElement.value : ""
        };
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
        console.log("In destroy");
    }
}
