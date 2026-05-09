I want to make a plugin for siyuan-note, a note taking application, where whenever i switch tabs between notes it auto focuses that note in the document picker 

# Important

- Build the plugin to the root, not to dist since siyuan loads it directly from root
- add another script to build a package.zip that will package the plugin so that i can upload it to the marketplace
- make sure that when you make changes to the source you are rebuilding using the right script so that root files are updated

# Subfolders

- `siyuan-plugin-api-reference`: source of siyuan's api that you can use as a reference if needed
- `plugin-sample`: sample siyuan plugin that you can use as a reference

# Based on the SiYuan Note API reference, here are the functions you can use:

  1. Get the current note (active tab)
  There are two primary functions depending on whether you want the tab object or the editor instance directly:

   * getActiveTab(wndActive?: boolean): Tab: Returns the currently active tab object.
       * To get the document ID from a tab: (tab.model as Editor).editor.protyle.block.rootID
   * getActiveEditor(wndActive?: boolean): Protyle: Returns the Protyle instance of the currently active editor.
       * To get the document ID directly from the editor: editor.protyle.block.rootID

  2. Focus the note in the document picker (sidebar)
  The function to highlight and expand the document tree to a specific note is:

   * expandDocTree(options: { id: string, isSetCurrent?: boolean }): void
       * id: Use the rootID of the document you want to focus.
       * isSetCurrent: Set to true to select/highlight the note in the sidebar.

  Example Usage

    1 import { getActiveEditor, expandDocTree } from "siyuan";
    2
    3 const editor = getActiveEditor();
    4 if (editor) {
    5     const docId = editor.protyle.block.rootID;
    6     expandDocTree({
    7         id: docId,
    8         isSetCurrent: true
    9     });
   10 }

  Additional Tip
  If you want to perform an action every time the user switches tabs or opens a new note, you can listen to the switch-protyle event in your
  plugin's onload method:

   1 this.eventBus.on("switch-protyle", (event) => {
   2     const docId = event.detail.protyle.block.rootID;
   3     console.log("Switched to note:", docId);
   4 });
