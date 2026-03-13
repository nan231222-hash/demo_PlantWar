import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PauseManger')
export class PuaseManger extends Component {

    @property(Node)
    pauseMenu: Node = null;
    @property(Node)
    resume: Node = null;
    @property(Node)
    restart: Node = null;
    @property(Node)
    quit: Node = null;

    start() {
        this.initialization();
    }

    update(deltaTime: number) {
        
    }
    initialization(){
        this.pauseMenu.active = false;
        this.resume.active = false;
        this.restart.active = false;
        this.quit.active = false;
        
    }
}


