export function init () { 
    class miFooter extends HTMLElement {
        constructor() {
            super();
            this.render();
        }
        
        render() {
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML = `
                <style>
                    .header{
                        background-color: #FFA0EA;
                        width: 100%;
                        padding: 100px;
                        box-sizing: border-box;
                        text-align: center;
                        font-size: 13px;
                        font-weight: bold;
                    }
                </style>
                <div class="header">
                    Footer
                </div>
            `;
        }
    };
    customElements.define("mi-footer", miFooter);
};