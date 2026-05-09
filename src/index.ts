import {
    Plugin,
    expandDocTree
} from "siyuan";
import "./index.scss";

export default class AutoDocFocusPlugin extends Plugin {

    onload() {
        this.eventBus.on("switch-protyle", this.handleSwitchProtyle);
    }

    onunload() {
        this.eventBus.off("switch-protyle", this.handleSwitchProtyle);
    }

    private handleSwitchProtyle = (event: any) => {
        const docId = event.detail.protyle.block.rootID;
        if (docId) {
            expandDocTree({
                id: docId,
                isSetCurrent: true
            });
        }
    }
}
