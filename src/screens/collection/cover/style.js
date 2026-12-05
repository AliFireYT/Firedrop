import styled from 'styled-components/native'
import { StyleSheet } from 'react-native'
import { BaseInput } from 'co/form'
import { Buttons } from 'co/button'

export const Wrap = styled.View`
    flex: 1;
`

export const Actions = styled.View`
    margin: ${({theme})=>theme.padding.medium}px;
    margin-bottom: 0;
    border-radius: ${({theme})=>theme.padding.medium}px;
    background-color: ${({theme})=>theme.glass?.surface || theme.background.alternative};
    overflow: hidden;
    ${({theme})=>theme.glass ? `
        border-width: ${StyleSheet.hairlineWidth}px;
        border-color: ${theme.glass.border};
    ` : ''}
`

export const Dialog = styled.View`
    flex: 1;
    justify-content: center;
    padding: ${({theme})=>theme.padding.large}px;
    background-color: rgba(0,0,0,0.55);
`

export const DialogBox = styled.View`
    width: 100%;
    max-width: 420px;
    align-self: center;
    padding: ${({theme})=>theme.padding.medium}px;
    border-radius: ${({theme})=>theme.padding.medium}px;
    background-color: ${({theme})=>theme.glass?.raised || theme.background.regular};
    ${({theme})=>theme.glass ? `
        border-width: ${StyleSheet.hairlineWidth}px;
        border-color: ${theme.glass.border};
    ` : ''}
`

export const DialogInput = styled(BaseInput)`
    min-height: 48px;
    border-width: ${StyleSheet.hairlineWidth}px;
    border-color: ${({theme})=>theme.glass?.border || theme.color.border};
    border-radius: ${({theme})=>theme.padding.small}px;
    padding-horizontal: ${({theme})=>theme.padding.medium}px;
    margin-bottom: ${({theme})=>theme.padding.medium}px;
`

export const DialogButtons = styled(Buttons)`
    justify-content: flex-end;
`