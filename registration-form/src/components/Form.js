import React, { Component } from 'react'
class Form extends Component {
    constructor(props) {
        super(props)
        this.state = {
            Name: '',
            Phone: '',
            Birthday:'',
            Address:'',
            Id:'',
            Email:'',
            Gender:''
        }
    }
    handleNameChange = event => {
		this.setState({
			Name: event.target.value
		})
	}
    handlePhoneChange = event => {
		this.setState({
			Phone: event.target.value
		})
	}
    handleBirthdayChange = event => {
		this.setState({
			Birthday: event.target.value
		})
	}
    handleAddressChange = event => {
		this.setState({
			Address: event.target.value
		})
	}
    handleIdChange = event => {
		this.setState({
			Id: event.target.value
		})
	}
    handleEmailChange = event => {
		this.setState({
			Email: event.target.value
		})
	}
    handleGenderChange = event => {
		this.setState({
			Gender: event.target.value
		})
	}
    handleSubmit = event => {
        alert("Form Submitted!");
		event.preventDefault()
    }
    render() {
		const { username, comments, topic } = this.state
		return (
			<form onSubmit={this.handleSubmit}>
				<div>
					<label>Name</label>
					<input
						type="text"
						// value={Name}
						onChange={this.handleNameChange}
					/>
				</div>
				<div>
					<label>Phone</label>
					<textarea
						// value={Phone}
						onChange={this.handlePhoneChange}
					/>
				</div>
				<div>
                    <label>Birthday</label>
					<textarea
						// value={Birthday}
						onChange={this.handleBirthdayChange}
					/>
                </div>
                <div>
                    <label>Address</label>
					<textarea
						// value={Address}
						onChange={this.handleAddressChange}
					/>
                </div>
                <div>
                    <label>Id</label>
					<textarea
						// value={Id}
						onChange={this.handleIdChange}
					/>
                </div>
                <div>
                    <label>Email</label>
					<textarea
						// value={Email}
						onChange={this.handleEmailChange}
					/>
                </div>
                <div>
                    <label>Gender</label>
					<textarea
						// value={Gender}
						onChange={this.handleGenderChange}
					/>
                </div>
                    <button type="submit">Submit</button>
			</form>
		)
	}
}

export default Form