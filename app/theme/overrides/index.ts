import { Theme } from '@mui/material/styles'
import { ComponentsPropsList } from '@mui/material'


export type OwnerStateThemeType = {
    theme: Theme
    ownerState: ComponentsPropsList[keyof ComponentsPropsList] & Record<string, unknown>
}
import MuiButton from './button'
import MuiPaper from './paper'
import MuiBox from './box'
import MuiChip from './chip'

const Overrides = () => {
const button = MuiButton()
const paper = MuiPaper()
const box = MuiBox()
const chip = MuiChip()
return Object.assign(
    button,
    paper,
    box,
    chip
)
}
export default Overrides
