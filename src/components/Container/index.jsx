import Container from './styles'

function Main({theme, ...props}) {

    
    return(
        <Container {...props} theme={theme}></Container>
    )
}
 
export default Main