import React, { Component } from 'react'
import "./Header.css"
import { Link } from 'react-router-dom'

export default class Header extends Component {
    render() {
        return (
        <header >
            <nav>
                <ul>
                    <li>
                        <Link to={'/'}>Главная</Link>
                    </li>
                    <li>
                        <Link to={'/about'}>О нас</Link>
                    </li>
                    <li>
                        <Link to={'/login'}>Войти</Link>
                    </li>
                    <li>
                        <Link to={'register'}>Регистрация</Link>
                    </li>
                </ul>
            </nav>
        </header>
        )
    }
}