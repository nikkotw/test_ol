// ColorPickerModalView.js

import View from '@ckeditor/ckeditor5-ui/src/view'
import ButtonView from '@ckeditor/ckeditor5-ui/src/button/buttonview'
import ColorPicker from '@ckeditor/ckeditor5-ui/src/colorpicker/colorpickerview'
import checkIcon from '@ckeditor/ckeditor5-core/theme/icons/check.svg'


export default class ColorPickerModalView extends View {

  constructor(locale, defaultValue) {
    super(locale)

    this.ccolor = defaultValue || ''
    const c = new ColorPicker(locale, {
      columns: 4,
      colorGrid: [
        { color: '#f00', label: 'Red' },
        { color: '#0f0', label: 'Green' },
        { color: '#00f', label: 'Blue' }
        // Add more colors as needed
      ]
    })
    this.myColorPicker = c;
    const buttonApply = this._createButton('Apply', checkIcon, 'ck-apply-color')

    buttonApply.on('execute', () => {
      const color = this.element.querySelector('input').value || ''
      // Here you can handle the color selection, e.g., apply it to the editor
      this.ccolor = '#' + color
      this.fire('colorSelected', { color: this.ccolor })
      this.hide() // Hide the modal after applying the color
    })

    this.setTemplate({
      tag: 'div',
      attributes: {
        class: ['ck', 'ck-modal'],
        style:
          'display: none; position: absolute; padding: 10px; border: 1px solid #333; background:#222'
      },
      children: [
        {
          tag: 'div',
          children: [this.myColorPicker]
        },
        {
          tag: 'div',
          children: [buttonApply]
        }
      ]
    })
  }

  setMyColor(value) {
    if (value && !!this.myColorPicker) this.myColorPicker.color = value
  }

  _createButton(label, icon, className, eventName) {
    const button = new ButtonView(this.locale)

    button.set({
      label,
      icon,
      tooltip: false
    })

    button.extendTemplate({
      attributes: {
        class: className
      }
    })

    if (eventName) {
      button.delegate('execute').to(this, eventName)
    }

    return button
  }

  show() {
    this.element.style.display = 'block'
  }

  hide() {
    this.element.style.display = 'none'
  }

  _createColorPicker() {
    // todo: Placeholder for the color picker creation
    // This could be a more complex UI or a third-party color picker library
  }
}
