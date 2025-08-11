/**
 * @license Copyright (c) 2003-2023, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */
import { ClassicEditor as ClassicEditorBase } from '@ckeditor/ckeditor5-editor-classic';
import { Essentials } from '@ckeditor/ckeditor5-essentials';
import { Bold, Italic, Strikethrough, Underline } from '@ckeditor/ckeditor5-basic-styles';
import { Heading } from '@ckeditor/ckeditor5-heading';
import { Link } from '@ckeditor/ckeditor5-link';
import { Paragraph } from '@ckeditor/ckeditor5-paragraph';
import { CloudServices } from '@ckeditor/ckeditor5-cloud-services';
import { FontSize, FontColor, FontBackgroundColor } from '@ckeditor/ckeditor5-font';
import { Alignment } from '@ckeditor/ckeditor5-alignment';
import AutoPlaceholder from '@ckeditor/autoplaceholder/src/autoplaceholder';
export default class ClassicEditor extends ClassicEditorBase {
    static builtinPlugins: (typeof Essentials | typeof Bold | typeof Italic | typeof Strikethrough | typeof Underline | typeof CloudServices | typeof Heading | typeof Link | typeof Paragraph | typeof AutoPlaceholder | typeof FontSize | typeof FontColor | typeof FontBackgroundColor | typeof Alignment)[];
    static defaultConfig: {
        toolbar: {
            items: string[];
        };
        autoplaceholder: {
            tokenList: {
                token: string;
                name: string;
                field: string;
                fields: never[];
                type: string;
            }[];
            label: string;
            textos: {
                label: string;
                save: string;
                cancel: string;
            };
        };
        language: string;
        additionalLanguages: string[];
    };
}
