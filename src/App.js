import './App.css';
import Board from './components/Board/Board';
import { useReducer } from 'react'
import AppContext from './contexts/Context'
import { reducer } from './reducer/reducer';
import TakeBack from './components/Control/bits/TakeBack';
import MovesList from './components/Control/bits/MoveList';
import Control from './components/Control/Control';
import { initGameState } from './constant';

function App() {

    const [appState, dispatch ] = useReducer(reducer,initGameState);

    const providerState = {
        appState,
        dispatch
    }

    return (
        <AppContext.Provider value={providerState} >
            <div className="App">
                <Board/>
                <Control>
                    <MovesList/>
                    <TakeBack/>
                </Control>
            </div>
        </AppContext.Provider>
    ); 
}

export default App;