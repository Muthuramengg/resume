import { useEffect, useState } from "react"
let GUESS_NO: number = 0;
export default function Wordle(){
    const [wordle,setWordle] = useState<string>("");
    const [wordList,setWordList] = useState<string[]>([]);
    const [guesses,setGuesses] = useState<string[][]>(Array.from({length: 6}, ()=> new Array(5).fill("")));
    const [currentGuess, setCurrentGuess] = useState<number[]>([]);
    const [isDone, setIsDone] = useState<boolean>(false);
    useEffect(()=>{
        fetch("https://random-word-api.herokuapp.com/word?length=5&number=1000")
        .then(res => res.json())
        .then(data => setWordList(data));
    },[])
    useEffect(()=>{
        changeWordle()
    },[wordList])
    useEffect(()=>{    
        globalThis.addEventListener("keydown", handleEventListener)

        return ()=> {
            globalThis.removeEventListener("keydown",handleEventListener);
        }
    },[guesses])

    const handleEventListener=(val: KeyboardEvent)=>{ 
        if(GUESS_NO > 5) return false;
        if(val.key === 'Enter'){
            updateCurrentGuess();
            return;
        }
        setGuesses((prev) => {                   
            const next = [...prev];
            const row = [...next[GUESS_NO]];
            if(val.key === 'Backspace'){       
                const notEmpty = row.findLastIndex(val => val !== "")
                if(notEmpty<0){
                    return prev;
                }
                row[notEmpty] = '';
                next[GUESS_NO] = row;
                return next;                    
            }        
            if(!/^[a-zA-z]$/.test(val.key)) {
                return prev;
            };          
            const curr = prev[GUESS_NO].indexOf(''); 
            if(curr===-1) return prev;
            row[curr] = val.key.toUpperCase();
            next[GUESS_NO] = row;
            // console.log('prev',next)
            return next;
        });
    }
    const updateCurrentGuess = () =>{          
        const word = guesses[GUESS_NO].join('');
        if(word.length < 5) return false;
        const value = GUESS_NO;
        setCurrentGuess(prev=> [...prev, value])
        if (word !== wordle) {
            GUESS_NO++;
            if(GUESS_NO>5) setIsDone(true)
            return;
        }
        if(word === wordle) { 
            GUESS_NO = 6;
            setIsDone(true);
        }
        if(GUESS_NO > 5) setIsDone(true);
    }
    const nextWord = () =>{
        GUESS_NO = 0;
        changeWordle();
        setGuesses(Array.from({length: 6}, ()=> new Array(5).fill("")))
        setCurrentGuess([]);
        setIsDone(false);
    }
    const changeWordle = () =>{
        if(wordList.length>0){
            const randomNumber = Math.floor(Math.random()*1000);
            setWordle(wordList[randomNumber].toUpperCase());
        }
    }
    return (
        <div>
            <h1>Wordle</h1>
            <div id="wrap">
              {
                guesses.map((value,index)=>{                    
                    return (
                        <div className="lines" key={index+1}>      
                            {
                                value.map((word,i)=>{
                                    const isSubmitted = currentGuess.includes(index);
                                    let boxColour = '';
                                    if(isSubmitted){
                                        if(wordle.includes(word)){
                                            if(wordle[i] === word){
                                                boxColour = ' flip green';
                                            }else{
                                                boxColour = ' flip yellow';
                                            }
                                            
                                        }else{
                                            boxColour = ' flip grey';
                                        }
                                    }
                                    return (
                                        <div className={`box${boxColour}`} key={i+1}>{word}</div>
                                    )
                                }
                                )
                            }
                        </div>
                    )
                })
              }
            </div>  
            <div id="next">
              {isDone && <button onClick={()=>nextWord()}>NEXT</button>}
            </div>      
        </div>
    )
}