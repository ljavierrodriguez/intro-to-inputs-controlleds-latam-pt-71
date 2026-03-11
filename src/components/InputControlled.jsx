import React, { useState } from 'react'

const InputControlled = () => {

    const [search, setSearch] = useState("zapatos")

    const [show, setShow] = useState(false)

    const [option, setOption] = useState("2")

    const [texto, setTexto] = useState("")

    const [datos, setDatos] = useState({
        username: '',
        password: ''
    })

    const handleSubmit = e => {
        e.preventDefault()
        console.log(datos)
        setDatos({ username: '', password: '' })
    }

    const handleChange = e => {
        const { id, value } = e.target
        setDatos({
            ...datos,
            [id]: value
        })
    }

    return (
        <>
            <div className='w-50 mx-auto my-3'>
                <p>Search: {search}</p>
                <input type="text" className="form-control" placeholder='Search...' value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                    }}
                />
            </div>
            <div className='w-50 mx-auto my-3'>
                <select value={option} onChange={(e) => setOption(e.target.value)} className='form-select'>
                    <option value="1">Opcion 1</option>
                    <option value="2">Opcion 2</option>
                    <option value="3">Opcion 3</option>
                </select>
            </div>

            <div className='w-50 mx-auto my-3'>
                <textarea className='form-control' value={texto} onChange={(e) => setTexto(e.target.value)} />
            </div>

            <div className='w-50 mx-auto my-3'>
                <label className="form-label">
                    <input
                        type="checkbox"
                        name="opcion"
                        id="opcion_show"
                        checked={show}
                        onChange={(e) => setShow(e.target.checked)}
                    />
                    {show ? "hide" : "show"}
                </label>
            </div>

            <div className='w-50 mx-auto my-3'>
                <form onSubmit={handleSubmit}>
                    <input type="text" className="form-control mb-3" id='username' value={datos.username} placeholder='username' onChange={handleChange} />
                    <input type="password" className="form-control mb-3" id='password' value={datos.password} placeholder='password' onChange={handleChange} />
                    <button className="btn btn-primary w-100">Login</button>
                </form>
            </div>
        </>
    )
}

export default InputControlled