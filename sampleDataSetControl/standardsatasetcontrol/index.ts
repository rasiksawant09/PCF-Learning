/// <reference types="powerapps-component-framework" />
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import DataSetInterfaces = ComponentFramework.PropertyHelper.DataSetApi;
type DataSet = ComponentFramework.PropertyTypes.DataSet;

export class standardsatasetcontrol implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    /**
     * Empty constructor.
     */
    private _container: HTMLDivElement;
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
        console.log("init called");
        // context.parameters.sampleDataSet.columns.forEach(function (column: DataSetInterfaces.Column) {
        //     console.log(column.name);
        // });``
        this._container = container;

    }


    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Add code to update control view
        console.log("updateView called");

        this._container.innerHTML = "";
        const table = document.createElement("table");
        table.className = "dataset-table";
        const tr = document.createElement("tr");
        context.parameters.sampleDataSet.columns.forEach(function (column: DataSetInterfaces.Column) {
            console.log(column.name);
            const th = document.createElement("th");
            th.appendChild(document.createTextNode(column.displayName));
            tr.appendChild(th);
        });
        table.appendChild(tr);
        context.parameters.sampleDataSet.sortedRecordIds.forEach(function (recordId: string) {
            console.log(recordId);
            const tr = document.createElement("tr");
            context.parameters.sampleDataSet.columns.forEach(function (column: DataSetInterfaces.Column) {
                const td = document.createElement("td");
                td.appendChild(document.createTextNode(context.parameters.sampleDataSet.records[recordId].getFormattedValue(column.name)));
                tr.appendChild(td);
            });
            // const record = context.parameters.sampleDataSet.records[recordId];
            // const emailRaw = record.getValue("Email Address");
            // const email = record.getFormattedValue("Email Address");
            // console.log(`emailRaw: ${emailRaw}`);
            // console.log(`email: ${email}`);
            table.appendChild(tr);

        });
        this._container.appendChild(table);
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
