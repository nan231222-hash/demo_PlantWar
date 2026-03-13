import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Start')
export class Start extends Component {
    onChangeScence(){
        director.loadScene('02-GameScene')
    }
}


