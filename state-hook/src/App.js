import React from 'react'
import './App.css';
import ClassCounter from './hookcomponents/ClassCounter'
import HookCounter from './hookcomponents/HookCounter'
import HookCounterTwo from './hookcomponents/HookCounterTwo';
import HookCounterThree from './hookcomponents/HookCounterThree';
import HookCounterFour from './hookcomponents/HookCounterFour';
import ClassCounterOne from './hookcomponents/ClassCounterOne';
import HookCounterOne from './hookcomponents/HookCounterOne';
import ClassMouse from './hookcomponents/ClassMouse';
import HookMouse from './hookcomponents/HookMouse';
import MouseContainer from './hookcomponents/MouseContainer';
import IntervalClassCounter from './hookcomponents/IntervalClassCounter';
import IntervalHookCounter from './hookcomponents/IntervalHookCounter';
import DataFetching from './hookcomponents/DataFetching';
import EventHandler from './hookcomponents/EventHandler';
import EventHandling from './hookcomponents/EventHandling';
import Events from './hookcomponents/Events';
import ComponentC from './hookcomponents/ComponentC';
import CounterOne from './hookcomponents/CounterOne';
import CounterTwo from './hookcomponents/CounterTwo';
import CounterThree from './hookcomponents/CounterThree';

export const UserContext = React.createContext()
export const ChannelContext = React.createContext()
function App() {
		return (
			<div className="App">
				 <ClassCounter /> 
				 <HookCounter />
				 <HookCounterTwo />
				 <HookCounterThree />
				 <HookCounterFour />
				 <ClassCounterOne />
				 <HookCounterOne />
				 <ClassMouse />
				 <HookMouse />
				 <MouseContainer />
				 <IntervalClassCounter />
				 <IntervalHookCounter />
				 <DataFetching />
				 <EventHandler />
				 <EventHandling />
				 <Events />
				 <CounterOne />
				 <CounterTwo />
				 <CounterThree />
				 <UserContext.Provider value={'Ramya'}>
        		 	<ChannelContext.Provider value={'Intern'}>
				 		<ComponentC />
				 	</ChannelContext.Provider>
				 </UserContext.Provider>

        </div>
		)
	}

export default App
