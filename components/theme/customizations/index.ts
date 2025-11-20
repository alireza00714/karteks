import { Components, Theme } from '@mui/material/styles'
import {
  accordionCustomizations,
  accordionDetailsCustomizations,
  accordionSummaryCustomizations,
} from './accordion'
import { buttonCustomizations } from './button'
import { checkboxCustomizations } from './checkbox'
import { chipCustomizations } from './chip'
import { dialogCustomizations } from './dialog'
import { dialogActionsCustomizations } from './dialogActions'
import { dialogContentCustomizations } from './dialogContent'
import { dialogTitleCustomizations } from './dialogTitle'
import { iconButtonCustomizations } from './iconButton'
import { inputCustomizations } from './input'
import { paperCustomizations } from './paper'
import { radioCustomizations } from './radio'
import { menuItemCustomizations, selectCustomizations } from './select'
import { switchCustomizations } from './switch'
import { popoverCustomizations } from './popover'
import { skeletonCustomizations } from './skeleton'

export const componentCustomizations: Components<Theme> = {
  MuiButton: buttonCustomizations,
  MuiIconButton: iconButtonCustomizations,
  MuiOutlinedInput: inputCustomizations,
  MuiCheckbox: checkboxCustomizations,
  MuiRadio: radioCustomizations,
  MuiSwitch: switchCustomizations,
  MuiDialog: dialogCustomizations,
  MuiPaper: paperCustomizations,
  MuiDialogContent: dialogContentCustomizations,
  MuiDialogActions: dialogActionsCustomizations,
  MuiDialogTitle: dialogTitleCustomizations,
  MuiChip: chipCustomizations,
  MuiAccordion: accordionCustomizations,
  MuiAccordionSummary: accordionSummaryCustomizations,
  MuiAccordionDetails: accordionDetailsCustomizations,
  MuiSelect: selectCustomizations,
  MuiMenuItem: menuItemCustomizations,
  MuiPopover: popoverCustomizations,
  MuiSkeleton: skeletonCustomizations,
}

export { paletteConfig } from './palette'
