import { useState } from 'react'
import PropTypes from 'prop-types'
import t from 't'
import { Alert } from 'react-native'
import { useSelector, useDispatch } from 'react-redux'
import { oneCreate, oneCoverUpload } from 'data/actions/collections'

import Header from 'co/navigation/header'
import Button, { Buttons } from 'co/button'
import Form from '../edit/form'

const emptyObject = {}

function AddCollectionForm({ route: { params={} }, navigation }) {
    const dispatch = useDispatch()
    const firstGroup = useSelector(state=>state.collections.groups.length ? state.collections.groups[0] : emptyObject)

    const [loading, setLoading] = useState(false)
    const [newItem, setNewItem] = useState(()=>({
        title: params.title || '',
        public: false,
        parentId: params.parentId || firstGroup._id,
        view: 'list'
    }))

    const onSave = ()=>{
        setLoading(true)

        const { coverFile, ...collectionData } = newItem

        dispatch(oneCreate(
            collectionData,
            item=>{
                const finish = ()=>{
                    navigation.goBack()
                    params.onSuccess && params.onSuccess(item)
                }

                if (coverFile) {
                    dispatch(oneCoverUpload(
                        item._id,
                        coverFile,
                        finish,
                        error=>{
                            Alert.alert(t.s('error'), error?.message || String(error))
                            finish()
                        }
                    ))
                } else {
                    finish()
                }
            },
            ()=>{
                setLoading(false)
            }
        ))
    }

    const onChange = (changedFields={})=>
        setNewItem(state=>({
            ...state,
            ...changedFields
        }))

    const disabled = !(newItem.title||'').trim() || loading

    return (
        <>
            <Header.Title parentId={newItem.parentId}>
                {typeof newItem.parentId == 'number' ? t.s('createSubFolder') : t.s('collectionNew')}
            </Header.Title>

            <Form
                {...newItem}
                focus='title'
                navigation={navigation}
                onSave={onSave}
                onChange={onChange}>
                <Buttons vertical>
                    <Button
                        title={t.s('create')}
                        bold
                        background='color.accent'
                        disabled={disabled}
                        onPress={onSave} />
                </Buttons>
            </Form>
        </>
    )
}

AddCollectionForm.propTypes = {
    route: PropTypes.shape({
        params: PropTypes.shape({
            title: PropTypes.string,
            parentId: PropTypes.oneOfType([
                PropTypes.string,
                PropTypes.number
            ]),
            onSuccess: PropTypes.func
        })
    })
}

export default AddCollectionForm