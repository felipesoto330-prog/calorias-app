import { useState } from "react"

function App() {
  
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [edad, setEdad] = useState("")
  const [factorActividad, setFactorActividad] = useState("")
  const [resultado, setResultado] = useState(null)
  const [estado, setEstado] = useState("")

  
  const calcular = (e) => {
    e.preventDefault()

    if (!peso || !altura || !edad || !factorActividad) {
      alert("Por favor complete los campos")
      return
    }

    const caloriasCalculadas = (10 * Number(peso)) + (6.25 * Number(altura)) - (5 * Number(edad)) + (500 * Number(factorActividad))
    let clasificacion = ""

    if (caloriasCalculadas > 2500) {
      clasificacion = "Superávit / Muy Alto"
    } else if (caloriasCalculadas >= 2000 && caloriasCalculadas <= 2500) {
      clasificacion = "Normal"
    } else {
      clasificacion = "Déficit / Bajo"
    }

    setResultado(caloriasCalculadas.toFixed(2))
    setEstado(clasificacion)
  }

  
  const limpiar = () => {
    setPeso("")
    setAltura("")
    setEdad("")
    setFactorActividad("")
    setResultado(null)
    setEstado("")
  }

  
  const obtenerColor = () => {
    if (estado === "Superávit / Muy Alto") {
      return "danger"
    } else if (estado === "Normal") {
      return "warning"
    } else if (estado === "Déficit / Bajo") {
      return "secondary"
    } else {
      return "info"
    }
  }

  
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Calculadora de Calorías Diarias</h3>
            </div>
            <div className="card-body">
              <form onSubmit={calcular}>
                <div className="mb-3">
                  <label className="form-label">Peso actual (kg)</label>
                  <input 
                    className="form-control" 
                    type="number" 
                    step="0.1"
                    placeholder="Ej: 75.5"
                    value={peso}
                    onChange={(e) => setPeso(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Altura (cm)</label>
                  <input 
                    className="form-control" 
                    type="number" 
                    placeholder="Ej: 175"
                    value={altura}
                    onChange={(e) => setAltura(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Edad (años)</label>
                  <input 
                    className="form-control" 
                    type="number" 
                    placeholder="Ej: 22"
                    value={edad}
                    onChange={(e) => setEdad(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Factor de actividad (1.2 a 1.9)</label>
                  <input 
                    className="form-control" 
                    type="number" 
                    step="0.01"
                    placeholder="Ej: 1.55"
                    value={factorActividad}
                    onChange={(e) => setFactorActividad(e.target.value)}
                  />
                </div>
                <div className="d-flex gap-2 mb-3">
                  <button type="submit" className="btn btn-primary">Calcular</button>
                  <button type="button" className="btn btn-secondary" onClick={limpiar}>Limpiar</button>
                </div>
              </form>
              {resultado && (
                <div className={`alert alert-${obtenerColor()} my-3`}>
                  <h5>Resultado</h5>
                  <p><strong>Requerimiento estimado: </strong>{resultado} kcal</p>
                  <p><strong>Categoría: </strong>{estado}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App