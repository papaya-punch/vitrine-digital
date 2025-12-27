import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    // Adicione aqui os tipos do seu tema quando necessário
    colors: {
      primary: string
      secondary: string
      background: string
      text: string
    }
  }
}

