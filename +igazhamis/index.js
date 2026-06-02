import { SelectManager } from "./selectManager.js";
import { ViewElement } from "./viewElement.js";
import { CardArea } from "./cardArea.js";
import { ResultArea } from "./resultArea.js";

import data from "./data.json" with {type:"json"}

const manager = new SelectManager(data.questions)
const view = new ViewElement(manager)

view.appendTo(document.body)
manager.play()
