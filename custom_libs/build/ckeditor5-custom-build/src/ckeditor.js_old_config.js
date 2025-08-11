/**
 * @license Copyright (c) 2003-2021, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

// The editor creator to use.
import ClassicEditorBase from '@ckeditor/ckeditor5-editor-classic/src/classiceditor';

import Essentials from '@ckeditor/ckeditor5-essentials/src/essentials';

import Bold from '@ckeditor/ckeditor5-basic-styles/src/bold';
import Italic from '@ckeditor/ckeditor5-basic-styles/src/italic';
import Strikethrough from '@ckeditor/ckeditor5-basic-styles/src/strikethrough';
import Underline from '@ckeditor/ckeditor5-basic-styles/src/underline';
import Alignment from '@ckeditor/ckeditor5-alignment/src/alignment';
// import ListStyle from '@ckeditor/ckeditor5-list/src/liststyle';
// import Indent from '@ckeditor/ckeditor5-indent/src/indent';


// import Paragraph from '@ckeditor/ckeditor5-paragraph/src/paragraph';
import Heading from '@ckeditor/ckeditor5-heading/src/heading';

import FontFamily from '@ckeditor/ckeditor5-font/src/fontfamily';
import FontSize from '@ckeditor/ckeditor5-font/src/fontsize';
import FontColor from '@ckeditor/ckeditor5-font/src/fontcolor';
import FontBackgroundColor from '@ckeditor/ckeditor5-font/src/fontbackgroundcolor';
// import Table from '@ckeditor/ckeditor5-table/src/table';
// import TableToolbar from '@ckeditor/ckeditor5-table/src/tabletoolbar';
// import TextTransformation from '@ckeditor/ckeditor5-typing/src/texttransformation';

// import TableProperties from '@ckeditor/ckeditor5-table/src/tableproperties';
// import TableCellProperties from '@ckeditor/ckeditor5-table/src/tablecellproperties';
// ClassicEditor
//     .create( document.querySelector( '#editor' ), {
//         plugins: [ Table, TableToolbar, TableProperties, TableCellProperties, Bold, /* ... */ ],
//         toolbar: [ 'insertTable', /* ... */ ],
//         table: {
//             contentToolbar: [
//                 'tableColumn', 'tableRow', 'mergeTableCells',
//                 'tableProperties', 'tableCellProperties'
//             ],

//             tableProperties: {
//                 // Configuration of the TableProperties plugin.
//                 // ...
//             },

//             tableCellProperties: {
//                 // Configuration of the TableCellProperties plugin.
//                 // ...
//             }
//         }
//     } )
//     .then( /* ... */ )
// .catch( /* ... */ );

// import { TableToolbar } from '@ckeditor/ckeditor5-table/src';
// import { TableProperties } from '@ckeditor/ckeditor5-table/src';
// import { TableCellProperties } from '@ckeditor/ckeditor5-table/src';

import Link from '@ckeditor/ckeditor5-link/src/link';

import Autoplaceholder from '@ckeditor/autoplaceholder/autoplaceholder';
// import tokenList from '@ckeditor/autoplaceholder/samples/tokens';

export default class ClassicEditor extends ClassicEditorBase { }

// Plugins to include in the build.
ClassicEditor.builtinPlugins = [
  Essentials,
  Heading,

  Bold,
  Italic,
  Strikethrough,
  Underline,
  // Indent,
  Alignment,
  // ListStyle,

  FontFamily,
  FontSize,
  FontColor,
  FontBackgroundColor,
  Link,
  // Paragraph,
  Autoplaceholder,

  // Table,
  // TableToolbar,
  // TableProperties,
  // TableCellProperties

];

// ClassicEditor.extraPlugins = [ allowNestedTables ]
// Editor configuration.
ClassicEditor.defaultConfig = {
  // extraPlugins: [allowNestedTables],
  toolbar: {
    items: [
      'undo', 'redo',
      "|",
      "heading",
      "|",
      "fontSize", "fontColor", "fontBackgroundColor",
      "|",
      "bold", "italic", 'strikethrough', 'underline',
      "|",
      "alignment",
      // "|",
      // "bulletedList", "numberedList",
      // "|",
      // "indent", "outdent",
      // "|",
      // "insertTable",
      "|",
      "link" /*, "|", "autoplaceholder"*/
    ]
  },
  // table: {
  //   contentToolbar: [
  //     'tableColumn',
  //     'tableRow',
  //     'mergeTableCells',
  //     'tableProperties', 'tableCellProperties'
  //   ]
  // },
  /*autoplaceholder: {
    tokenList
  },*/
  // This value must be kept in sync with the language defined in webpack.config.js.
  language: 'en',
  additionalLanguages: ['en', 'es', 'fr']
};

// function allowNestedTables(editor) {
//   editor.model.schema.on('checkChild', (evt, args) => {
//     const context = args[0];
//     const childDefinition = args[1];
//     if (context.endsWith('tableCell') && childDefinition && childDefinition.name == 'table') {
//       // Prevent next listeners from being called.
//       evt.stop();
//       // Set the checkChild()'s return value.
//       evt.return = true;
//     }
//   }, {
//     priority: 'highest'
//   });
// }
