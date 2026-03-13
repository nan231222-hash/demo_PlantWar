import { _decorator, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameOverUi')
export class GameOverUi extends Component {
    @property(Label)
    heightestScoreLabel:Label = null
    @property(Label)
    currentScoreLabel:Label = null

    showGameOverUI(heighestScore:number,currentScore:number){
        this.node.active = true;
        this.heightestScoreLabel.string = heighestScore.toString();
        this.currentScoreLabel.string = currentScore.toString();
    }
}


