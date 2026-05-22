//import { render } from 'React'
import React, { Component } from "react";

class Form extends Component {
    state = {
        name: '',
        idade: ''
    }


    handleSumit = (e) => {
        e.preventDefault()
        let { name } = this.state  
        name = name

        console.log('funcionou', name)
    }

    handleInputChange = (e) => {
        this.setState({
            name: e.target.value
        })
    }
//////////////

    handleSumit = (e) => {
        e.preventDefault()
        let { idade } = this.state  
        idade = idade

        console.log('funcionou', idade)
    }

    handleInputChange1 = (e) => {
        this.setState({
            idade: e.target.value
        })
    }

    render() {

        const { name } = this.state  
        const { idade } = this.state  
        return (
            <section>
                <form onSubmit={this.handleSumit}>
                    <label>  Nome:
                        <input onChange={this.handleInputChange} type='text' placeholder='Nome' />
                    </label>
                    <br/>
                    <label>  idade:
                        <input onChange={this.handleInputChange1} type='number' placeholder='idade' />
                    </label>
                    <br/>
                    <button type='submit'>Enviar</button>
                </form>
                <h3>{name} </h3>
                <h3>{idade} </h3>
            </section>
        )
    }
}

export default Form
