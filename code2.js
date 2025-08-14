gdjs.killCode = {};
gdjs.killCode.localVariables = [];
gdjs.killCode.GDresetObjects1= [];
gdjs.killCode.GDresetObjects2= [];
gdjs.killCode.GDmoedasObjects1= [];
gdjs.killCode.GDmoedasObjects2= [];
gdjs.killCode.GDtextovitoriaObjects1= [];
gdjs.killCode.GDtextovitoriaObjects2= [];
gdjs.killCode.GDvidasObjects1= [];
gdjs.killCode.GDvidasObjects2= [];


gdjs.killCode.asyncCallback9793596 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.killCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase1", false);
}gdjs.killCode.localVariables.length = 0;
}
gdjs.killCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.killCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.killCode.asyncCallback9793596(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.killCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.killCode.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.killCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.killCode.GDresetObjects1.length = 0;
gdjs.killCode.GDresetObjects2.length = 0;
gdjs.killCode.GDmoedasObjects1.length = 0;
gdjs.killCode.GDmoedasObjects2.length = 0;
gdjs.killCode.GDtextovitoriaObjects1.length = 0;
gdjs.killCode.GDtextovitoriaObjects2.length = 0;
gdjs.killCode.GDvidasObjects1.length = 0;
gdjs.killCode.GDvidasObjects2.length = 0;

gdjs.killCode.eventsList1(runtimeScene);
gdjs.killCode.GDresetObjects1.length = 0;
gdjs.killCode.GDresetObjects2.length = 0;
gdjs.killCode.GDmoedasObjects1.length = 0;
gdjs.killCode.GDmoedasObjects2.length = 0;
gdjs.killCode.GDtextovitoriaObjects1.length = 0;
gdjs.killCode.GDtextovitoriaObjects2.length = 0;
gdjs.killCode.GDvidasObjects1.length = 0;
gdjs.killCode.GDvidasObjects2.length = 0;


return;

}

gdjs['killCode'] = gdjs.killCode;
