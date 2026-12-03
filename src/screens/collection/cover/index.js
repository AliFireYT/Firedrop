import { useEffect, useRef, useState } from 'react'
import { Alert, Modal } from 'react-native'
import PropTypes from 'prop-types'
import t from 't'
import { useSelector, useDispatch } from 'react-redux'
import { launchImageLibrary } from 'react-native-image-picker'
import { load } from 'data/actions/covers'
import { oneCoverUpload } from 'data/actions/collections'

import { Wrap, Actions, Dialog, DialogBox, DialogInput, DialogButtons } from './style'
import Field from './field'
import Items from './items'
import Goto from 'co/goto'
import Button from 'co/button'

const getFileName = (type='image/jpeg')=>{
    const ext = (type.split('/')[1] || 'jpeg').replace('jpeg','jpg')
    return `collection-cover-${Date.now()}.${ext}`
}

function CollectionCovers({ route: { params={} }, navigation }) {
    const dispatch = useDispatch()
    const { query, items } = useSelector(state=>state.covers)
    const [url, setUrl] = useState(null)

    const onSearch = query=>{
        dispatch(load(query))
    }

    const close = ()=>setUrl(null)

    const onUrlSave = ()=>{
        const value = (url || '').trim()
        if (!value.startsWith('http://') && !value.startsWith('https://')) {
            Alert.alert(t.s('error'), 'Enter a valid image URL beginning with http:// or https://')
            return
        }

        params.onChange && params.onChange({ cover: [value] })
        close()
        navigation.goBack()
    }

    const onGallery = async ()=>{
        try{
            const result = await launchImageLibrary({
                mediaType: 'photo',
                quality: 1,
                selectionLimit: 1
            })

            if (result.didCancel)
                return

            if (result.errorCode)
                throw new Error(result.errorMessage || result.errorCode)

            const asset = result.assets?.[0]
            if (!asset?.uri)
                return

            const cover = {
                uri: asset.uri,
                name: asset.fileName || getFileName(asset.type),
                type: asset.type || 'image/jpeg'
            }

            if (params._id > 0) {
                dispatch(oneCoverUpload(
                    params._id,
                    cover,
                    ()=>navigation.goBack(),
                    error=>Alert.alert(t.s('error'), error?.message || String(error))
                ))
            } else {
                params.onChange && params.onChange({ coverFile: cover })
                navigation.goBack()
            }
        }catch(error){
            Alert.alert(t.s('error'), error?.message || String(error))
        }
    }

    const onSelect = cover=>{
        params.onChange && params.onChange({ cover: [ cover ] })
        navigation.goBack()
    }

    const initialQuery = useRef(query)
    useEffect(()=>{
        dispatch(load(initialQuery.current))
    }, [dispatch])

    return (
        <Wrap>
            <Actions>
                <Goto
                    icon='image'
                    label={t.s('add')+' '+t.s('images').toLowerCase()}
                    onPress={onGallery} />
                <Goto
                    last
                    icon='link'
                    label='Use image URL'
                    onPress={()=>setUrl('')} />
            </Actions>

            <Field query={query} onSearch={onSearch} />
            <Items items={items} onSelect={onSelect} />

            <Modal
                visible={url !== null}
                transparent
                animationType='fade'
                onRequestClose={close}>
                <Dialog>
                    <DialogBox>
                        <DialogInput
                            value={url || ''}
                            onChangeText={setUrl}
                            placeholder='https://'
                            autoFocus
                            autoCapitalize='none'
                            keyboardType='url'
                            textContentType='URL'
                            onSubmitEditing={onUrlSave}
                            returnKeyType='done' />
                        <DialogButtons>
                            <Button title={t.s('cancel')} onPress={close} />
                            <Button title={t.s('add')} bold onPress={onUrlSave} />
                        </DialogButtons>
                    </DialogBox>
                </Dialog>
            </Modal>
        </Wrap>
    )
}

CollectionCovers.options = {
    animation: 'fade',
    title: t.s('icon')
}

CollectionCovers.propTypes = {
    route: PropTypes.shape({
        params: PropTypes.shape({
            _id: PropTypes.number,
            onChange: PropTypes.func
        })
    })
}

export default CollectionCovers