gdjs.fase1Code = {};
gdjs.fase1Code.localVariables = [];
gdjs.fase1Code.GDNewSpriteObjects1= [];
gdjs.fase1Code.GDNewSpriteObjects2= [];
gdjs.fase1Code.GDblocosObjects1= [];
gdjs.fase1Code.GDblocosObjects2= [];
gdjs.fase1Code.GDceuObjects1= [];
gdjs.fase1Code.GDceuObjects2= [];
gdjs.fase1Code.GDcaoelhoObjects1= [];
gdjs.fase1Code.GDcaoelhoObjects2= [];
gdjs.fase1Code.GDmoedaObjects1= [];
gdjs.fase1Code.GDmoedaObjects2= [];
gdjs.fase1Code.GDbauObjects1= [];
gdjs.fase1Code.GDbauObjects2= [];
gdjs.fase1Code.GDinimigoObjects1= [];
gdjs.fase1Code.GDinimigoObjects2= [];
gdjs.fase1Code.GDplaca_9595dObjects1= [];
gdjs.fase1Code.GDplaca_9595dObjects2= [];
gdjs.fase1Code.GDplacaeObjects1= [];
gdjs.fase1Code.GDplacaeObjects2= [];
gdjs.fase1Code.GDmoedasObjects1= [];
gdjs.fase1Code.GDmoedasObjects2= [];
gdjs.fase1Code.GDtextovitoriaObjects1= [];
gdjs.fase1Code.GDtextovitoriaObjects2= [];
gdjs.fase1Code.GDvidasObjects1= [];
gdjs.fase1Code.GDvidasObjects2= [];


gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects = Hashtable.newFrom({"caoelho": gdjs.fase1Code.GDcaoelhoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects = Hashtable.newFrom({"bau": gdjs.fase1Code.GDbauObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects = Hashtable.newFrom({"caoelho": gdjs.fase1Code.GDcaoelhoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects = Hashtable.newFrom({"moeda": gdjs.fase1Code.GDmoedaObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects = Hashtable.newFrom({"bau": gdjs.fase1Code.GDbauObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects = Hashtable.newFrom({"caoelho": gdjs.fase1Code.GDcaoelhoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigoObjects1Objects = Hashtable.newFrom({"inimigo": gdjs.fase1Code.GDinimigoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDplaca_95959595dObjects1Objects = Hashtable.newFrom({"placa_d": gdjs.fase1Code.GDplaca_9595dObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigoObjects1Objects = Hashtable.newFrom({"inimigo": gdjs.fase1Code.GDinimigoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDplacaeObjects1Objects = Hashtable.newFrom({"placae": gdjs.fase1Code.GDplacaeObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects = Hashtable.newFrom({"caoelho": gdjs.fase1Code.GDcaoelhoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects = Hashtable.newFrom({"bau": gdjs.fase1Code.GDbauObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects = Hashtable.newFrom({"caoelho": gdjs.fase1Code.GDcaoelhoObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigoObjects1Objects = Hashtable.newFrom({"inimigo": gdjs.fase1Code.GDinimigoObjects1});
gdjs.fase1Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("bau"), gdjs.fase1Code.GDbauObjects1);
gdjs.copyArray(runtimeScene.getObjects("caoelho"), gdjs.fase1Code.GDcaoelhoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDbauObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDbauObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDbauObjects1[i].getBehavior("Animation").setAnimationName("abrido");
}
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("caoelho"), gdjs.fase1Code.GDcaoelhoObjects1);
gdjs.copyArray(runtimeScene.getObjects("moeda"), gdjs.fase1Code.GDmoedaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDmoedaObjects1 */
gdjs.copyArray(runtimeScene.getObjects("moedas"), gdjs.fase1Code.GDmoedasObjects1);
{for(var i = 0, len = gdjs.fase1Code.GDmoedaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDmoedaObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}{for(var i = 0, len = gdjs.fase1Code.GDmoedasObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDmoedasObjects1[i].getBehavior("Text").setText("moedas: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("bau"), gdjs.fase1Code.GDbauObjects1);
gdjs.copyArray(runtimeScene.getObjects("caoelho"), gdjs.fase1Code.GDcaoelhoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("inimigo"), gdjs.fase1Code.GDinimigoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDinimigoObjects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDinimigoObjects1[i].getVariableBoolean(gdjs.fase1Code.GDinimigoObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDinimigoObjects1[k] = gdjs.fase1Code.GDinimigoObjects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDinimigoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDinimigoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDinimigoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDinimigoObjects1[i].addForce(60, 0, 0);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("inimigo"), gdjs.fase1Code.GDinimigoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase1Code.GDinimigoObjects1.length;i<l;++i) {
    if ( gdjs.fase1Code.GDinimigoObjects1[i].getVariableBoolean(gdjs.fase1Code.GDinimigoObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.fase1Code.GDinimigoObjects1[k] = gdjs.fase1Code.GDinimigoObjects1[i];
        ++k;
    }
}
gdjs.fase1Code.GDinimigoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDinimigoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDinimigoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDinimigoObjects1[i].addForce(-(60), 0, 0);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("inimigo"), gdjs.fase1Code.GDinimigoObjects1);
gdjs.copyArray(runtimeScene.getObjects("placa_d"), gdjs.fase1Code.GDplaca_9595dObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigoObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDplaca_95959595dObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDinimigoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDinimigoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDinimigoObjects1[i].returnVariable(gdjs.fase1Code.GDinimigoObjects1[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("inimigo"), gdjs.fase1Code.GDinimigoObjects1);
gdjs.copyArray(runtimeScene.getObjects("placae"), gdjs.fase1Code.GDplacaeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigoObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDplacaeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase1Code.GDinimigoObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDinimigoObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDinimigoObjects1[i].returnVariable(gdjs.fase1Code.GDinimigoObjects1[i].getVariables().getFromIndex(0)).setBoolean(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("bau"), gdjs.fase1Code.GDbauObjects1);
gdjs.copyArray(runtimeScene.getObjects("caoelho"), gdjs.fase1Code.GDcaoelhoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDbauObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("textovitoria"), gdjs.fase1Code.GDtextovitoriaObjects1);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "end", false);
}{for(var i = 0, len = gdjs.fase1Code.GDtextovitoriaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDtextovitoriaObjects1[i].getBehavior("Text").setText("você venceu!!");
}
}}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() < 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "kill", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("caoelho"), gdjs.fase1Code.GDcaoelhoObjects1);
gdjs.copyArray(runtimeScene.getObjects("inimigo"), gdjs.fase1Code.GDinimigoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDcaoelhoObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9382964);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("vidas"), gdjs.fase1Code.GDvidasObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}{for(var i = 0, len = gdjs.fase1Code.GDvidasObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvidasObjects1[i].getBehavior("Text").setText("vidas: " + runtimeScene.getScene().getVariables().getFromIndex(1).getAsString());
}
}}

}


};

gdjs.fase1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase1Code.GDNewSpriteObjects1.length = 0;
gdjs.fase1Code.GDNewSpriteObjects2.length = 0;
gdjs.fase1Code.GDblocosObjects1.length = 0;
gdjs.fase1Code.GDblocosObjects2.length = 0;
gdjs.fase1Code.GDceuObjects1.length = 0;
gdjs.fase1Code.GDceuObjects2.length = 0;
gdjs.fase1Code.GDcaoelhoObjects1.length = 0;
gdjs.fase1Code.GDcaoelhoObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDbauObjects1.length = 0;
gdjs.fase1Code.GDbauObjects2.length = 0;
gdjs.fase1Code.GDinimigoObjects1.length = 0;
gdjs.fase1Code.GDinimigoObjects2.length = 0;
gdjs.fase1Code.GDplaca_9595dObjects1.length = 0;
gdjs.fase1Code.GDplaca_9595dObjects2.length = 0;
gdjs.fase1Code.GDplacaeObjects1.length = 0;
gdjs.fase1Code.GDplacaeObjects2.length = 0;
gdjs.fase1Code.GDmoedasObjects1.length = 0;
gdjs.fase1Code.GDmoedasObjects2.length = 0;
gdjs.fase1Code.GDtextovitoriaObjects1.length = 0;
gdjs.fase1Code.GDtextovitoriaObjects2.length = 0;
gdjs.fase1Code.GDvidasObjects1.length = 0;
gdjs.fase1Code.GDvidasObjects2.length = 0;

gdjs.fase1Code.eventsList0(runtimeScene);
gdjs.fase1Code.GDNewSpriteObjects1.length = 0;
gdjs.fase1Code.GDNewSpriteObjects2.length = 0;
gdjs.fase1Code.GDblocosObjects1.length = 0;
gdjs.fase1Code.GDblocosObjects2.length = 0;
gdjs.fase1Code.GDceuObjects1.length = 0;
gdjs.fase1Code.GDceuObjects2.length = 0;
gdjs.fase1Code.GDcaoelhoObjects1.length = 0;
gdjs.fase1Code.GDcaoelhoObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDbauObjects1.length = 0;
gdjs.fase1Code.GDbauObjects2.length = 0;
gdjs.fase1Code.GDinimigoObjects1.length = 0;
gdjs.fase1Code.GDinimigoObjects2.length = 0;
gdjs.fase1Code.GDplaca_9595dObjects1.length = 0;
gdjs.fase1Code.GDplaca_9595dObjects2.length = 0;
gdjs.fase1Code.GDplacaeObjects1.length = 0;
gdjs.fase1Code.GDplacaeObjects2.length = 0;
gdjs.fase1Code.GDmoedasObjects1.length = 0;
gdjs.fase1Code.GDmoedasObjects2.length = 0;
gdjs.fase1Code.GDtextovitoriaObjects1.length = 0;
gdjs.fase1Code.GDtextovitoriaObjects2.length = 0;
gdjs.fase1Code.GDvidasObjects1.length = 0;
gdjs.fase1Code.GDvidasObjects2.length = 0;


return;

}

gdjs['fase1Code'] = gdjs.fase1Code;
