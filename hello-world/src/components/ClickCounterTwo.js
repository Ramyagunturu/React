import React, { Component } from 'react'
import withCounter from './WithCounter'

class ClickCounterTwo extends Component {

  render () {
    const { count, incrementCount } = this.props
		return (
     <button onClick={incrementCount}>
      {this.props.name } Clicked {count} times
      </button>
    )
	}
}

export default withCounter(ClickCounterTwo, 1)