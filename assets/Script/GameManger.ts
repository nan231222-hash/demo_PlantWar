import { _decorator, AudioClip, Component, director, Label, Node } from 'cc';
import { Player } from './Player';
import { GameOverUi } from './GameOverUi';
import { Enemy } from './Enemy';
import { AudioMgr } from './AudioMgr';
const { ccclass, property } = _decorator;

@ccclass('GameManger')
export class GameManger extends Component {

    private static instance:GameManger;
    public static getInstance():GameManger{
        return this.instance;
    }
    @property
    boomNumber0:number = 0;
    @property
    score:number = 0;
    
    private hp:number = null
    @property(Label)
    public boomNumber1:Label = null
    @property(Label)
    public lifeNumber:Label = null
    @property(Label)
    public Score:Label = null

    @property(Node)
    pauseMenu: Node = null;
    
    @property(Node)
    puaseButton:Node = null;
    @property(Node)
    resumeButton:Node = null;
    @property(Node)
    resumeButton1:Node = null;
    @property(Node)
    restartButton:Node = null;
    @property(Node)
    quitButton:Node = null;

    @property(Node)
    gameOver:Node = null;

    @property(Player)
    player:Player  =null
    
    @property(GameOverUi)
    GameOverUi:GameOverUi = null

    @property(AudioClip)
    buttonAudio:AudioClip = null;

    @property(AudioClip)
    addboomAudio:AudioClip = null;

    @property(AudioClip)
    useboomAudio:AudioClip = null;

    @property(AudioClip)
    gameoverAudio:AudioClip = null;

   
    

    start() {
        GameManger.instance = this;
    }
    
    public Addboom(){
        this.boomNumber0+=1;
        AudioMgr.inst.playOneShot(this.addboomAudio,0.3)
        this.boomNumber1.string = String(this.boomNumber0);
    }

    public Eddlife(){
        this.hp -=1;
        this.lifeNumber.string = String(this.hp);

    }
    public AddSore(addValue: number){
        this.score+=addValue;
        this.Score.string = String(this.score);
    }

    public GameOver(){
        let hScore = localStorage.getItem("HighestScore");
        let hScoreInt = 0;
        AudioMgr.inst.playOneShot(this.gameoverAudio,0.3)
        if(hScore !==null){
            hScoreInt = parseInt(hScore,10);
        }
        if(this.score>hScoreInt){
            localStorage.setItem("HighestScore",this.score.toString());
        }
        this.GameOverUi.showGameOverUI(hScoreInt,this.score);
        
    }
    

    onPauseBuuttonClick(){
        AudioMgr.inst.playOneShot(this.buttonAudio,0.3)
        director.pause();
        this.pauseMenu.active = true;
        this.player.disableControl();
        this.puaseButton.active = false;
        this.resumeButton.active = true;
    }
    onResumeBuuttonClick(){
        AudioMgr.inst.playOneShot(this.buttonAudio,0.3)
        director.resume();
        this.pauseMenu.active = false;
        this.player.enableControl();
        this.puaseButton.active = true;
        this.resumeButton.active = false;
        
    } 
    onRestartBuuttonClick(){
        AudioMgr.inst.playOneShot(this.buttonAudio,0.3)
        director.resume()
        director.loadScene('02-GameScene');
    }
    onQuitBuuttonClick(){
        AudioMgr.inst.playOneShot(this.buttonAudio,0.3)
        director.resume()
        director.loadScene('01-start');
    }

    isHaveBomb():boolean{
        return this.boomNumber0>0;
    }
    useBomb(){
        this.boomNumber0-=1;
        AudioMgr.inst.playOneShot(this.useboomAudio,0.3)
        this.boomNumber1.string = String(this.boomNumber0);
    }
}


