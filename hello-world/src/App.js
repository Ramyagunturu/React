import React, { Component } from 'react'
import './App.css'
import Form from './components/Form'
import ClickCounter from './components/ClickCounter'
import HoverCounter from './components/HoverCounter'
import LifecycleA from './components/LifecycleA'
import FragmentDemo from './components/FragementDemo'
import Table from './components/Table'
import ClickCounterTwo from './components/ClickCounterTwo'
import HoverCounterTwo from './components/HoverCounterTwo'
import Name from './components/dummy'
// import ComponentC from './components/ComponentC'

// export const UserContext = React.createContext()
// export const ChannelContext = React.createContext()

class App extends Component {
	render() {
		return (
			<div className="App">
				<Name />
				{/* <Age /> */}
				<Form />
				<ClickCounter /> 
				<HoverCounter />
				<LifecycleA />
				<FragmentDemo />
				<Table />
				<ClickCounterTwo />
				<HoverCounterTwo />
				{/* <UserProvider value="Ramya">
					<ComponentC />
				</UserProvider> */}
			</div>
		)
	}
}
	
export default App