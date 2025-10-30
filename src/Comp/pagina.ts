export function init () { 
    class miPagina extends HTMLElement {
        constructor() {
            super();
            this.render();
        }
        
        render() {
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML = `
                <style>
                    .cont-pagina{
                        width: 100%;
                        display: flex;
                        flex-direction: column;
                        gap: 40px;
                    }

                    .seccion{
                        width: 80%;
                        max-width: 600px;
                        margin: 0 auto;
                    }
                    
                    .seccion-uno{
                        margin-top: 40px;
                    }
                    .seccion-uno>h1{
                        font-size: 46px;
                    }

                    .seccion-dos{
                        display: flex;
                        flex-direction: column;
                    }

                    .seccion-tres{
                        height: 110px;
                        width: 50%;
                        max-width: 300px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }
                    .seccion-cuatro{
                        max-width: 300px;
                        display: flex;
                        flex-direction: column;
                        margin-bottom: 40px;
                        
                    }
                    .input{
                        border: 2px solid black;
                    }
                    .button-enviar{
                        border: none;
                        background-color: #9CBBE9;
                    }
                    .button-volver{
                        border: 2px solid black;
                        margin-top: 70px;
                    }
                        
                    .seccion-cuatro_el{
                        margin-bottom: 20px;
                        padding: 10px;
                        font-size: 16px;
                        border-radius: 3px;
                    }
                </style>
                
                <div class="cont-pagina">
                    <div class="seccion-uno seccion">
                        <h1>Titulo de esta pagina</h1>
                        <p>Este es el contenido de la pagina</p>
                    </div>
                    
                    <div class="seccion-dos seccion">
                        <h2>Subtitulo</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam consequuntur iure voluptas quia accusantium voluptatum aspernatur provident et repudiandae quam veritatis, libero porro sit beatae laboriosam a aut consequatur quidem?</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam consequuntur iure voluptas quia accusantium voluptatum aspernatur provident et repudiandae quam veritatis, libero porro sit beatae laboriosam a aut consequatur quidem?</p>
                    </div>

                    <div class="seccion-tres seccion">
                        <p><strong>Un poco mas de texto pero esta vez alineado al centro de esta seccion porque, <em>por que no?!</em></strong></p>
                    </div>

                    <div class="seccion-dos seccion">
                        <h2>Otro subtitulo</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam consequuntur iure voluptas quia accusantium voluptatum aspernatur provident et repudiandae quam veritatis, libero porro sit beatae laboriosam a aut consequatur quidem?</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam consequuntur iure voluptas quia accusantium voluptatum aspernatur provident et repudiandae quam veritatis, libero porro sit beatae laboriosam a aut consequatur quidem?</p>
                    </div>

                    <div class="seccion-cuatro seccion">
                        <label for="nombre">Nombre</label>
                        <input class="input seccion-cuatro_el" id="nombre" type="text" placeholder="Ingrese su nombre"/>
                        <button class="button-enviar seccion-cuatro_el">Enviar</button>
                        <button class="button-volver seccion-cuatro_el">Volver</button>
                    </div>

                </div>
            `;
        }
    };
    customElements.define("mi-pagina", miPagina);
};