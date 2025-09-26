import styled from "styled-components";

export const Button = styled.button`
    background: ${props =>
        props.theme === "primary"
            ? 'linear-gradient( 180deg, #fe7e5d 0%, #ff6378 100%)'
            : 'transparent'} ;
    border: ${props => props.theme === "primary" ? 'none' : '1px solid #fff'};
    font-size: 16px;
    color: #fff;
    padding: 16px 32px;
    border-radius: 30px;
    cursor: pointer;
    width: fit-content;

    &:hover {
        opacity: ${props => props.theme === 'primary' ? 0.8 : 0.9};
        background: ${props => props.theme === 'primary' ? '' : 'linear-gradient( 180deg, #fe7e5d 0%, #ff6378 100%)'};
    }
    &:active {
        opacity: ${props => props.theme === 'primary' ? 0.6 : 0.8};
    }
      
`