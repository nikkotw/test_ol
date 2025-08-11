<template>
  <table id="mytable" class=" w-100 table table-hover bg-white">
    <thead>
      <TR v-if="ccol.length > 0">
        <th class="text-secondary" scope="colgroup" :colspan="ccol.length + 13">
          <span>
            <button v-if="isopen" class="btn btn-outline-secondary btn-sm pb-1 py-0 mr-1" @click="closeCols()">
              <small>
                <i class="icon-arrow-right"></i>
                <i class="icon-arrow-left"></i>
                {{ $t("lang.button.close") }}
              </small>
            </button>

            <button v-if="!isopen" class="btn btn-outline-secondary btn-sm pb-1 py-0 mr-1" @click="openCols()">
              <small>
                <i class="icon-arrow-left"></i>
                <i class="icon-arrow-right"></i>
                {{ $t("lang.label.open") }}
              </small>
            </button>
          </span>
          {{ $t("lang.mycontacts.mycustomcolumns") }}
        </th>
      </TR>
      <tr>
        <th v-if="checkbox" scope="col" style="width: 10px; border-top: 0px">
          <div class="">
            <div class="btn-group">
              <button type="button" :class="allselected || allpageselected ? 'bg-primary' : ''"
                class="btn btn-sm btn-white" data-toggle="dropdown">
                <span class="">
                  <i v-if="allselected || allpageselected" class="text-white icon-check-circle"></i>
                  <i v-if="!allselected && !allpageselected" class="icon-circle-o"></i>
                </span>
              </button>
              <button type="button" :class="allselected || allpageselected ? 'bg-primary' : ''"
                class="border btn btn-sm btn-white dropdown-toggle" data-toggle="dropdown" aria-haspopup="true"
                aria-expanded="false"></button>
              <div class="dropdown-menu dropdown-menu-right">
                <button @click="toggleAllPages()" :class="allselected ? 'text-primary' : ''" class="dropdown-item"
                  type="button">
                  <small>{{ $t("lang.mycontacts.selectallpages") }}
                    <i v-if="model.noselectall" class="icon-lock"></i>
                  </small>
                  <i v-if="allselected" class="text-primary icon-checkmark"></i>
                </button>
                <button @click="toggleAll()" :class="allpageselected ? 'text-primary' : ''" class="dropdown-item"
                  type="button">
                  <small>{{ $t("lang.mycontacts.selectonlypages") }} </small>
                  <i v-if="allpageselected" class="text-primary icon-checkmark"></i>
                </button>
              </div>
            </div>
          </div>
        </th>

        <th :class="!isopen ? 'closed' : ''" class="" v-for="(customCol, keyc) in ccol">
          <span class="text-primary">{{ customCol }}</span>
        </th>

        <template v-for="(header, keyh) in headers" v-if="
          header.role_id == undefined || header.role_id == currentUser.role_id
        ">
          <th :key="'header' + keyh" :style="'width:' + header.size" v-if="
            (header.visible == undefined || header.visible) &&
            (header.permission == undefined ||
              hasPermissions(header.permission))
          " class="border-top-0">
            <span v-if="header.icon !== undefined">
              <img width="20px" :src="require('@/assets/images/' + header.icon)" />
            </span>

            <span v-if="header.orderby == undefined">{{ header.label }} </span>
            <span v-else v-bind:class="header.orderby ? 'text-primary' : ''" @click="
              orderBy(header.field, header.order), orderActive(header.field)
              "><i class="icon-arrow-down" v-if="header.order == 'ASC'" />
              <i class="icon-arrow-up" v-else />
              {{ header.label }}
            </span>
            <Tooltip v-if="header.tooltip_value" :text="header.tooltip_value" :width="'auto'">
              <i class="d-inline ml-2 cursor-pointer text-secondary ml-2 fa " :class="header.tooltip_icon"></i>
            </Tooltip>
          </th>
        </template>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, trkey) in data" @click="toggleItem(row.id, row.business_contact_status_id)"
        :class="isActive(row.id) ? 'table-primary' : ''"
        v-if="row.role_id == undefined || row.role_id == currentUser.role_id">
        <td v-if="checkbox" class="cursor-pointer">
          <div>
            <div class="form-check">
              <input class="form-check-input" type="checkbox" value="" :id="'flexCheckDefault-' + row.id"
                :checked="isActive(row.id)" />
            </div>
          </div>
        </td>

        <td class="overflowhide" v-for="(customColumnValue, keyvalue) in customColumns"
          v-if="hasPermissionColumn(cols[keyvalue])" :class="isOpenClass(keyvalue)">
          <span style="width: 150px" v-if="getRowValues(customColumnValue.id, trkey)">
            <Tooltip :text="getRowValues(customColumnValue.id, trkey)" :width="'auto'">
              {{ getRowValues(customColumnValue.id, trkey) }}
            </Tooltip>
          </span>
        </td>

        <template v-for="(colg, key) in cols" v-if="hasPermissionColumn(cols[key])">
          <td :key="'row' + key" v-if="
            headers[key] &&
            (headers[key].permission == undefined ||
              hasPermissions(headers[key].permission))
          " :class="headers[key].class" :style="headers[key].percentage !== undefined
                ? 'width:' + headers[key].percentage
                : ''
              ">
            <span v-for="col in colg" @click="gotoLink(col.type, row[col.link])" :class="col.type == 'link' && row[col.link]
                ? 'text-primary cursor-pointer'
                : ''
              " :style="headers[key].size !== undefined
                  ? 'width:' + headers[key].size
                  : ''
                ">
              <span v-if="col.type == 'icon'" @click="handleType2(col, row[col.value_emit])">
                <i :class="col.icon_class" class="mr-2 ml-2" />
              </span>

              <span class="mr-2" v-for="icon in col.icons" v-if="!row[icon.icon_if] && icon.icon_false">
                <Tooltip :text="icon.tooltip_false_value === undefined
                    ? icon.tooltip_false
                    : row[icon.tooltip_false_value]
                  " :width="'auto'" v-if="icon.tooltip_false || icon.tooltip_false_value">
                  <i class="d-inline ml-2 cursor-pointer" :class="icon.icon_false"></i>
                </Tooltip>
                <i v-else class="d-inline ml-2 cursor-pointer" :class="icon.icon_false"></i>
              </span>

              <span class="mr-2" v-for="icon in col.icons" v-if="
                row[col.value] == icon.icon_if_value &&
                icon.icon_if_value != null
              ">
                <Tooltip :text="icon.tooltip_true" :width="'auto'" v-if="icon.tooltip_true">
                  <i class="d-inline ml-2 cursor-pointer" :class="icon.icon_true"></i>
                </Tooltip>
                <i v-else class="d-inline ml-2 cursor-pointer" :class="icon.icon_true"></i>
              </span>

              <span class="mr-2" v-for="icon in col.icons" v-if="
                (row[icon.icon_if] && icon.icon_true) ||
                row[col.if_value] == icon.icon_if_value
              ">
                <Tooltip :text="icon.tooltip_true_value === undefined
                    ? icon.tooltip_true
                    : row[icon.tooltip_true_value]
                  " :width="'auto'" v-if="icon.tooltip_true || icon.tooltip_true_value">
                  <i class="d-inline ml-2 cursor-pointer" :class="icon.icon_true"></i>
                </Tooltip>

                <i v-if="
                  !icon.tooltip_true &&
                  !icon.tooltip_true_value &&
                  icon.icon_if != 'domain'
                " class="d-inline ml-2 cursor-pointer" :class="icon.icon_true"></i>

                <i class="d-inline ml-2 icon-facebook" v-if="
                  icon.icon_if == 'domain' && isFacebook(row[icon.icon_if])
                "></i>
                <i class="d-inline ml-2 icon-globe" v-if="
                  icon.icon_if == 'domain' && !isFacebook(row[icon.icon_if])
                "></i>
              </span>

              <Tooltip :text="getValue(row, col, 'tooltip')" :width="headers[key].size"
                v-if="row[col.tooltip] && col.type != 'email'">
                {{ getValue(row, col) }}
              </Tooltip>

              <span :class="{ 'text-primary font-weight-bold h6': row.totalRow }" :style="col.style" v-if="
                !row[col.tooltip] &&
                col.type != 'email' &&
                col.type != 'router' &&
                col.type != 'emit' &&
                col.type != 'itemBadge' &&
                col.type != 'image' &&
                col.type != 'peopleNames' &&
                col.type != 'ImageBadge' &&
                col.type != 'image-icon' &&
                col.type != 'imageSet' &&
                col.type != 'imageSetMultipleLines' &&
                col.type != 'imageSetClients' &&
                col.type != 'map' &&
                col.type != 'qty' &&
                col.type != 'itemBadgeConditional' &&
                col.type != 'campaignsBadge' &&
                col.type != 'progressStatus' &&
                col.type != 'targetProblem' &&
                col.type != 'statsBadge' &&
                col.type != 'listBadges' &&
                col.type != 'status' &&
                col.type != 'isAsync' &&
                col.type != 'clientActivity' &&
                col.type != 'html' &&
                col.type != 'btnAction' &&
                col.type != 'precentage' &&
                col.type != 'checkboxMultiple' &&
                col.type != 'setIcons' &&
                col.type != 'twoValues' &&
                col.type != 'setIconsString' &&
                col.type != 'time' &&
                col.type != 'targetsList' &&
                col.type != 'iconIfPipe' &&
                col.type != 'tooltipNote' &&
                col.type != 'btnIfNotNull' &&
                col.type != 'evaluationTasks' &&
                col.type != 'twoValueParenthesis'&&
                (!col.loading || (col.loading && !fieldsLoading))
              ">
                <span v-if="
                  getValue(row, col) && col.format && col.format == 'money'
                ">
                  {{ col.simbol }}
                </span>
                {{ getValue(row, col) }}
                <span v-if="
                  getValue(row, col) &&
                  col.format &&
                  col.format == 'percentage'
                ">
                  %
                </span>
              </span>

              <!-- type: twoValueParenthesis -->
              <template v-if="col.type == 'twoValueParenthesis'">
                <span v-if="row[col.value1] != null && row[col.value2] != null" class="text-center">
                  <span class="font-weight-bold">{{ row[col.value1] }}</span> {{ '(' + formatDate(row[col.value2]) + ')' }}
                </span>
              </template>

              <!-- type: evaluationTasks -->
              <template v-if="col.type == 'evaluationTasks'">
                <div class="row w-100">
                  <div class="col-md-12">
                    <div class="d-flex justify-content-center">
                      <select class="form-control w-50 mr-2 rounded-pill no-arrow text-center" :class="row[col.value1] == 1 ? 'text-danger' : ''" v-model="row[col.value1]" @change="$emit(col.emit1, row[col.value1], row[col.btnId])">
                        <option value="0">-</option>
                        <option value="1" class="text-danger">FAKE</option>
                      </select>
                      <select class="form-control w-50 rounded-pill no-arrow text-center" v-model="row[col.value2]" @change="$emit(col.emit2, row[col.value2], row[col.btnId])">
                        <option value="0">-</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                      </select>
                    </div>
                  </div>
                </div>
              </template>

              <!-- type: tooltipNote -->
              <template v-if="col.type == 'tooltipNote'">
                <span v-if="!col.value2 || row[col.value2] == null || row[col.value2] == undefined" class="bg bg-secondary text-white text-center" style="border-radius: 5px; padding: 1px 5px;">
                  <Tooltip :text="row[col.value] != null ? getValue(row, col) : $t('lang.label.notnotes')" :width="'auto'">
                    Info <i class="icon-info ml-1 mt-1 mr-1 text white"></i>
                  </Tooltip>
                </span>
                <span v-else :class="notesByLevel(row[col.value2])" style="border-radius: 5px; padding: 1px 5px;">
                  <Tooltip :text="row[col.value] != null ? getValue(row, col) : $t('lang.label.notnotes')" :width="'auto'">
                    {{row[col.value2]}}/10 <i class="icon-info ml-1 mt-1 mr-1 text white"></i>
                  </Tooltip>
                </span>
              </template>

              <!-- type: iconIfPipe -->
              <template v-if="col.type == 'iconIfPipe'">
                <span v-if="getValue(row, col) == 1 || getValue(row, col) == 2">
                  <i v-if="row[col.value2] > 30" class="icon-clock text-danger icon-small"></i>
                </span>
                <span v-else>
                  <span v-if="getValue(row, col) == 3 && col.value2 == 'starting_date'">
                    <i v-if="row[col.value2] && row[col.value2].slice(0, 10) <= new Date().toISOString().slice(0, 10)" class="icon-exclamation-triangle text-danger icon-small"></i>
                  </span>
                </span>
              </template>

              <!-- type: targetsList -->
              <template v-if="col.type == 'targetsList'">
                <div class="d-flex flex-column">
                  <div v-for="(order, i) in getValue(row, col)" :key="i">

                    <span v-if="order.loading" class="spinner-border text-light" role="status"
                      style="width: 1.5rem; height: 1.5rem;"></span>
                    <span v-if="!order.hide" class="badge text-white mb-1 px-3 py-1 rounded-pill"
                      :class="getColorFinished(order)"
                      @click="order.target_id && $emit('goToTarget', order.target_id)" style="cursor: pointer;">
                      {{ order.label }}
                    </span>
                    <i v-if="!order.hide" @click="$emit('removeOrder', { bookerId: row.id, targetId: order.target_id })"
                      class="icon-remove text-danger ml-2">
                    </i>

                  </div>
                </div>
                <div>
                  <i @click="$emit('addOrder', row)" class="icon-plus-square text-primary ml-2"></i>
                </div>
              </template>

              <!-- type: checkboxMultiple -->
              <span v-if="col.type == 'checkboxMultiple'">
                <input type="checkbox" v-model="row.checkToAction" />
              </span>

              <!-- type : html -->
              <span :style="col.style" v-if="
                col.type == 'html' &&
                (!col.loading || (col.loading && !fieldsLoading))
              ">
                <span v-html="getValue(row, col)"></span>
              </span>

              <!-- type : campaignsBadge -->
              <span v-if="
                !row[col.tooltip] &&
                col.type == 'campaignsBadge' &&
                (!col.loading || (col.loading && !fieldsLoading))
              ">
                <CampaignsOrder :order="col.formatNumber ? row : null" :orderId="getValue(row, col)" :qty="true" />
              </span>

              <!-- type : targetProblem -->
              <span v-if="
                !row[col.tooltip] &&
                col.type == 'targetProblem' &&
                (!col.loading || (col.loading && !fieldsLoading))
              ">
                <ContactsSituation :target_id="row.id" />
              </span>

              <Tooltip :text="row[col.tooltip_value]" :width="'auto'" v-if="row[col.tooltip_value]">
                <i class="d-inline ml-2 cursor-pointer text-secondary ml-2 fa " :class="col.tooltip_icon"></i>
              </Tooltip>

              <!-- type : statsBadge -->
              <span v-if="
                !row[col.tooltip] &&
                col.type == 'statsBadge' &&
                (!col.loading || (col.loading && !fieldsLoading))
              ">
                <StatsOrder :orderId="getValue(row, col)" :qty="true" :stats="row" />
              </span>

              <!-- type : twoValues -->
              <template v-if="col.type == 'twoValues'">
                <span>
                  {{ getValue(row, col) }}
                </span>

                <span class="mr-2" v-for="icon in col.value2.icons">

                  <template v-if="row[col.value2.value] == icon.icon_if_value">
                    <Tooltip :text="icon.tooltip_true_value === undefined
                      ? icon.tooltip_true
                      : row[icon.tooltip_true_value]
                      " :width="'auto'" v-if="icon.tooltip_true || icon.tooltip_true_value">
                      <i class="d-inline ml-2 cursor-pointer" :class="icon.icon_true"></i>


                    </Tooltip>
                  </template>
                </span>
              </template>

              <!-- type : setIcons -->
              <template v-if="col.type == 'setIcons'">
                <template v-for="(item) in getValue(row, col)">
                  <template v-for="(icon, j) in col.setIcons">
                    <span class="mx-2" v-if="icon.icon_if_value == item.state">
                      <Tooltip :text="icon.toolTipText + ' / ' + item.date" :width="'auto'">
                        <i :class="icon.icon_true"></i>
                      </Tooltip>
                    </span>
                  </template>
                </template>
              </template>

              <!-- type : setIconsString -->
              <template v-if="col.type == 'setIconsString'">

                <template v-for="(icon, j) in col.setIcons">
                  <!-- <template v-for="(item) in getValue(row, col)">                                  -->

                  <span class="mx-2" v-if="icon.icon_if_value == getValue(row, col)">
                    <Tooltip :text="icon.toolTipText" :width="'auto'">
                      <i :class="icon.icon_true"></i>
                    </Tooltip>
                  </span>
                  <!-- </template> -->
                </template>
                <!-- <template v-for="(icon) in col.setIcons">
                  <template v-for="(item) in getValue(row, col).split(',')">                  
                    <span class="mx-2" v-if="icon.icon_if_value == item">
                        <Tooltip :text="icon.toolTipText" :width="'auto'">
                          <i :class="icon.icon_true"></i>                           
                        </Tooltip>
                    </span>
                  </template>  
                </template> -->
              </template>

              <!-- type : btnIfNotNull -->
              <template v-if="col.type == 'btnIfNotNull'">
                <button 
                class="btn btn-primary btn-sm themed-button effect-btn w-40" 
                v-if="row[col.value_if] != null" 
                @click="$emit(col.emit, row[col.btnId])"
                >
                  <span class="text-center"> {{ col.name }}</span>
                </button>
              </template>

              <!-- type : btnAction -->
              <div class="w-100" v-if="col.type == 'btnAction'">
                <button class="btn btn-primary btn-sm themed-button effect-btn w-40"
                  :disabled="col.disabled.includes(row[col.value])" @click="$emit(col.emit, row[col.btnId])">
                  <span :class="!col.loading_data.includes(row[col.value])
                      ? 'px-3'
                      : 'px-1'
                    ">{{ col.name }}</span>
                  <span v-if="col.loading_data.includes(row[col.value])" class="ml-2 spinner-border spinner-border-sm"
                    role="status" aria-hidden="true">
                  </span>
                </button>
                <i v-if="row.action_ok == 'yes'" aria-checked="false" class="icon-checkmark text-success mr-2 ml-2"></i>
              </div>

              <!-- type : btnFieldAction -->
              <div class="w-100" v-if="col.type == 'btnFieldAction'">
                <input class="form-text-input mr-2" type="text" value="" :id="'inputField-' + row.id"
                  v-model="inputField[row[col.btnId]]" @change="change123(row[col.btnId])" />
                <button class="btn btn-primary btn-sm themed-button effect-btn w-40"
                  :disabled="col.disabled.includes(row[col.value])" @click="$emit(col.emit, row[col.btnId])">
                  <span :class="!col.loading_data.includes(row[col.value])
                      ? 'px-3'
                      : 'px-1'
                    ">{{ col.name }}</span>
                  <span v-if="col.loading_data.includes(row[col.value])" class="ml-2 spinner-border spinner-border-sm"
                    role="status" aria-hidden="true">
                  </span>
                </button>
                <i v-if="row.action_ok == 'yes'" aria-checked="false" class="icon-checkmark text-success mr-2 ml-2"></i>
              </div>

              <!-- type : isAsync -->
              <template v-if="col.type === 'isAsync'">
                <div v-if="getValue(row, col) == 'empty'" class="spinner-border text-primary" role="status"
                  style="width: 1rem; height: 1rem;"></div>

                <div v-else class="d-inline disabled">

                  <template v-if="typeof getValue(row, col) === 'string'">
                    <span v-if="getValue(row, col) != 'empty'">
                      {{ getValue(row, col) }}
                    </span>
                    <span class="ml-1" v-if="getValue(row, col) != 'empty' && col.format == 'percentage'">
                      %
                    </span>
                  </template>

                  <template v-else>

                    <template v-if="typeof getValue(row, col) === 'number'">

                      <span v-if="getValue(row, col) != 'empty'">
                        {{ getValue(row, col) }}
                      </span>

                    </template>

                    <template v-else>
                      <!-- <span v-if="getValue(row, col) != 'empty' &&  getValue(row, col) > 0"></span> -->
                      <span v-if="getValue(row, col) != 'empty'">
                        {{ getValue(row, col) }}
                      </span>

                      <span
                        v-if="getValue(row, col) != 'empty' && getValue(row, col) > 0 && col.format == 'percentage'">
                        %
                      </span>
                    </template>
                  </template>
                </div>
              </template>

              <!-- type : peopleNames -->
              <template v-if="
                col.type === 'peopleNames' && getValue(row, col).length > 0
              ">
                <div class="d-inline disabled" v-for="(item, i) in getValue(row, col)" :key="i">
                  <Tooltip :text="item" :width="'auto'">
                    <i class="d-inline ml-2 icon-user"></i>
                  </Tooltip>
                </div>
              </template>

              <!-- type : listBadges -->
              <template v-if="
                col.type === 'listBadges' && getValue(row, col).length > 0
              ">
                <div class="d-inline disabled" v-for="(item, i) in getValue(row, col)" :key="i">
                  <!-- <span v-html="getIcon(item.icon)"></span> -->
                  <!-- {{ getIcon(item.icon)}} -->
                  <Tooltip :text="item.tooltip" :width="'auto'">
                    <span class="d-inline" v-if="item.value">
                      <img v-if="item.icon" class="ml-1" :src="require('@/assets/images/' + item.icon)" alt="" srcset=""
                        width="18px" />
                      <span class="mx-2">
                        {{ item.value ? item.value : "___" }}
                      </span>
                    </span>
                  </Tooltip>
                </div>
              </template>

              <!-- type : status -->
              <template v-if="col.type === 'status'">
                <span v-if="row[col.value] == '1' && col.icon_to_true != null">
                  <i :class="col.icon_to_true"></i>
                </span>
                <span v-if="row[col.value] == '0' && col.icon_to_false != null">
                  <i :class="col.icon_to_false"></i>
                </span>
              </template>

              <!-- type :  ImageSet -->
              <template
                v-if="col.type == 'imageSet' && currentUser && currentUser.role_id !== 4 && currentUser.role_id !== '4'">
                <ImageSet v-if="col.from == 'target'" :target_id="row[col.value]" />
                <ImageSet v-else :client_id="row[col.value]" />
              </template>

              <!-- type :  imageSetMultipleLines -->
              <template
                v-if="col.type == 'imageSetMultipleLines' && currentUser && currentUser.role_id !== 4 && currentUser.role_id !== '4'">
                <ImageSetMultipleLines v-if="col.from == 'target'" :target_id="row[col.value]" />
                <ImageSetMultipleLines v-else :client_id="row[col.value]" />
              </template>



              <!-- type :  ImageSetClients -->
              <template v-if="col.type == 'imageSetClients'">
                <ImageSetClients :user_id="row[col.value]" />
              </template>

              <!-- type :  Image -->
              <template v-if="col.type == 'image'">
                <template v-if="col.hasTooltip">
                  <Tooltip :text="row[col.hasTooltip]">

                    <img v-if="col.isStatic" :src="flagActually(row[col.value])" alt="" srcset=""
                      :width="col.width ? col.width : '22px'" />

                    <img v-else class="rounded-circle" :src="row[col.value]" alt="" srcset=""
                      :width="col.width ? col.width : '28px'" />



                  </Tooltip>
                </template>

                <template v-else>
                  <img class="rounded-circle" :src="row[col.value]" alt="" srcset=""
                    :width="col.width ? col.width : '28px'" />
                </template>
              </template>

              <!-- type :  ImageBadge -->
              <template v-if="col.type == 'ImageBadge'">
                <img class="rounded-circle p-0 m-0" :src="require('@/assets/images/revene_ranking/mini/' +
                  row[col.value])
                  " width="58px" />
              </template>

              <!-- type :  itemBadgeConditional -->
              <template v-if="col.type == 'itemBadgeConditional'">

                <span v-if="col.format == 'score'">
                  <span class="font-weight-bold" :class="row[col.min] == 1 ? 'text-danger' : row[col.min] == 4 ? 'text-warning' : 'text-success'">{{ row[col.value] }}</span>
                </span>

                <span v-if="col.format != 'score'">
                  <span v-if="row.totalRow" class="text-primary font-weight-bold h6">
                    {{ row[col.value] }}
                    <span v-if="
                      getValue(row, col) &&
                      col.format &&
                      col.format == 'percentage'
                    ">
                      %
                    </span>
                  </span>
                  <span v-else :class="(row[col.min] != undefined && (row[col.value] > row[col.min] || row[col.min] == 0)) ||
                      (row[col.max] != undefined && row[col.value] < row[col.max])
                      ? ''
                      : 'badge badge-danger'
                    ">
                    {{ row[col.value] }}
                    <span v-if="
                      getValue(row, col) &&
                      col.format &&
                      col.format == 'percentage'
                    ">
                      %
                    </span>
                  </span>
                </span>

              </template>

              <!-- type :  itemBadge -->
              <template v-if="col.type == 'itemBadge'">
                <span v-if="row[col.value] != 'empty' && !col.format" :style="'border-radius: 5px; padding: 1px 4px; background-color:' +
                  bgColor(getValue(row, col), col) +
                  '; color:' +
                  textColor(getValue(row, col), col) +
                  '; font-size:' +
                  fontSize(getValue(row, col), col)
                  " v-html="getHtmlContent(row, col)"></span>

                <span v-if="col.format == 'fake' && !row.totalRow">
                  <span v-if="row[col.value] && row[col.value3]" class="ml-3" :style="'border-radius: 5px; padding: 1px 4px; background-color:' +
                  bgColor(getValue(row, col), col) +
                  '; color:' +
                  textColor(getValue(row, col), col) +
                  '; font-size:' +
                  fontSize(getValue(row, col), col)
                  ">        
                    {{ row[col.value3] }}          
                    <span class="ml-1" :style="'border-radius: 5px; background-color:' +
                    bgColor(getValue(row, col), col) +
                    '; color:' +
                    textColor(getValue(row, col), col) +
                    '; font-size:' +
                    fontSize(getValue(row, col), col)
                    " v-html="getHtmlContent(row, col)">
                    </span>
                  </span>
                </span>
              </template>

              <!-- type :  Image-icon -->
              <template v-if="col.type == 'image-icon'">
                <img class="" :src="imageIcon(row[col.value])" alt="" srcset="" width="24px" />
              </template>

              <!-- type :  progressStatus -->
              <div class="w-100 p-0 m-0" v-if="col.type == 'progressStatus' && !row.totalRow">
                <ProgressStatus :total="row[col.total]" :progress="row[col.progress]" />
              </div>

              <!-- type : clientActivity -->
              <span v-if="
                !row[col.tooltip] &&
                col.type == 'clientActivity' &&
                (!col.loading || (col.loading && !fieldsLoading))
              ">
                <ClientActivity :clientId="getValue(row, col)" />
              </span>

              <span v-if="col.loading && fieldsLoading"
                class="loadingres mr-1 ml-1 spinner-border loading-spinner text-primary">
              </span>

              <!-- type : map -->
              <span v-if="col.type == 'map'">
                <img class="float-right cursor-pointer" :src="'https://maps.googleapis.com/maps/api/staticmap?center=' +
                  row.location[0] +
                  '&zoom=9&key=' +
                  col.apikey +
                  '&size=150x50&maptype=map&sensor=false&path=color%3ablue|weight:2|fillcolor%3ablue|' +
                  getlocations2(row.location) +
                  '&cache=' +
                  row.id
                  " />
              </span>

              <!-- type : link -->
              <span class="mr-2 overflowhide text-primary cursor-pointer" v-if="
                col.type == 'link' &&
                col.value_if == getValue(row, col) &&
                getValue(row, col)
              ">
                <span>
                  <a :href="'https://google.com/search?q=' +
                    row[col.value_true] +
                    '+' +
                    row['city']
                    " target="blank">
                    <i class="d-inline ml-2 icon-location"></i>
                    {{ row[col.value_true] }}</a></span>
              </span>

              <!-- value : opportunities -->
              <span class="overflowhide" v-if="col.value == 'opportunities'">
                <ContactOpportunities :bcid="row.id" :campaignid="campaignid">
                </ContactOpportunities>
              </span>

              <!-- value : contact_name -->
              <div v-if="
                col.value == 'contact_name' &&
                !row['bounced'] &&
                permissionFront()
              ">
                <ContactStatus :bcid="row.id" :campaignid="campaignid">
                </ContactStatus>
              </div>

              <!-- type : router -->
              <span v-if="col.type == 'router'" :class="col.class">
                <router-link :to="col.url + getValue(row, col)">
                  <span>
                    <i v-if="col.icon != undefined" :class="col.icon"></i>
                    <span v-if="col.label != undefined">{{ col.label }}</span>
                    <span v-else-if="col.value_label != undefined">{{
                      row[col.value_label]
                    }}</span>
                  </span>
                </router-link>
              </span>

              <!-- type : email -->
              <span v-if="
                col.type == 'emit' &&
                ((col.value_if !== undefined &&
                  col.value_if == 'null' &&
                  !row[col.value]) ||
                  col.value_if == row[col.value] ||
                  (col.value_multiple_if !== undefined &&
                    evalIf(row, col.value_multiple_if)))
              " :class="col.class" @click="emitnow(col, row[col.value_emit], trkey)">
                <i v-if="col.icon != undefined" :class="col.icon"></i>
                <span v-if="col.label != undefined" :title="col.textShort && col.label.length > col.textShort
                    ? col.label
                    : ''
                  ">
                  {{
                    col.textShort
                      ? formatLabel(col.label, col.textShort)
                      : col.label
                  }}
                </span>
                <span v-else-if="col.value_label != undefined" :title="col.textShort && row[col.value_label].length > col.textShort
                    ? row[col.value_label]
                    : ''
                  ">
                  {{
                    col.textShort
                      ? formatLabel(row[col.value_label], col.textShort)
                      : row[col.value_label]
                  }}
                </span>
              </span>

              <span class="small" v-if="row[col.qty_value] > 0">
                ({{ row[col.qty_value] }})
              </span>

              <!-- type : qty -->
              <span v-if="col.type == 'qty'" :class="row[col.value] < col.min && col.class_danger">
                {{ row[col.value] }}
              </span>
              <!-- type : email -->
              <span v-if="col.type == 'email'">
                <Email v-if="col.type == 'email'" :email="getValue(row, col)" :model="data" :lockemails="emailLock()"
                  :rowkey="trkey" :status="row['business_contact_status_id']"
                  :status_email="row['business_contact_status_email']" :id="row.id">
                </Email>
              </span>

              <!-- type : time -->
              <span v-if="col.type == 'time'" class="badge" :class="taskOpenHoursClass(row[col.value])">
                {{ row[col.value] }}
                {{ col.type_format == undefined ? "h" : col.type_format }}
              </span>

              <!-- type : progressbar -->
              <div v-if="col.type == 'progressbar' && row[col.total] > 0">
                <div class="progress w100p">
                  <template v-for="(value, keyP) in col.values.filter(
                    el => el.total != 'setting'
                  )">
                    <div :key="key + keyP" class="progress-bar" :class="'bg-' + value.class" role="progressbar" :style="'width: ' +
                      calcPorcentage(row, col.total, value.total) +
                      '%'
                      " :title="col.tooltip"></div>
                  </template>
                </div>
                <div class="mt-3">
                  <template v-for="(value, keyP) in col.values">
                    <div :key="key + keyP + 'icon'" v-if="row[value.total] > 0">
                      <span class="icon-circle-o" :class="'text-' + value.class"></span>
                      {{ value.label }}
                    </div>
                  </template>

                  <template>
                    <div v-if="!col.values.some(value => row[value.total] > 0)">
                      <template v-for="(value, keyP) in col.values.filter(
                        el => el.total === 'setting'
                      )">
                        <div :key="key + keyP + 'icon'">
                          <span class="icon-circle-o" :class="'text-' + value.class"></span>
                          {{ value.label }}
                        </div>
                      </template>
                    </div>
                  </template>
                </div>
              </div>

              <!-- type : percentage -->
              <span v-if="col.type == 'percentage'">
                {{ convertToPercentage(row[col.value]) }}
              </span>
              <!-- type : Bubble -->
              <span v-if="col.type == 'bubble' && evaluateCondition(col, row)" @click="handleType2(col, row)">
                <span class="ml-1 p-0 circle  text-center text-white" :class="col.class">{{ row[col.value_if] }}</span>
              </span>

              <span v-if="col.type == 'icon' && row[col.value_if] === col.value" @click="handleType2(col, row)">
                <i :class="col.class"></i>
              </span>
              <!-- type : MULTIPLE -->
              <div v-if="col.type == 'multiple'" class="d-flex align-items-center">
                <div v-for="(element, index) in col.conditions" :key="index">
                  <span v-if="element.type == 'audio'">
                    <audio ref="audio" v-if="row[element.value_audio]" :src="row[element.value_audio]" controls></audio>
                  </span>

                  <span v-if="
                    element.type == 'icon' &&
                    row[element.value_if] == element.value
                  " @click="handleType2(element, row)">
                    <i :class="element.class"></i>
                  </span>
                  <span v-if="element.type == 'bubble' && row[element.value_if]" @click="handleType2(element, row)">
                    <span class="ml-1 p-0 circle bg-primary text-center text-white" :class="element.class">{{
                      row[element.value]
                      }}</span>
                  </span>

                  <div v-for="(badge, index) in element.badges" v-if="row[badge.badge_if]" :key="index"
                    :class="badge.badge_class" class="ml-2">
                    <!-- {{row[badge.badge_if] + badge.badge_value}} -->
                    <Tooltip :class="badge.class_tooltip" :text="badge.badge_tooltip" :width="'auto'"
                      v-if="badge.badge_value == undefined">
                      <i :class="badge.badge_icon" :v-if="badge.badge_icon">
                      </i>

                      <span>{{ badge.badge_label }}</span>
                    </Tooltip>

                    <Tooltip :class="badge.class_tooltip" :text="badge.badge_tooltip" :width="'auto'" v-if="
                      badge.badge_value != undefined &&
                      row[badge.badge_if] == badge.badge_value
                    ">
                      <i :class="badge.badge_icon" :v-if="badge.badge_icon">
                      </i>
                      <span>{{ badge.badge_label }}</span>
                    </Tooltip>
                  </div>
                </div>
              </div>
              <!-- type : END MULTIPLE -->

              <!-- type : percentage -->
              <span v-if="col.type == 'audio'">
                <audio ref="audio" v-if="row[col.value_audio]" :src="row[col.value_audio]" controls></audio>
              </span>

              <div v-for="badge in col.badges" v-if="row[badge.badge_if]" :class="badge.badge_class" class="ml-2">
                <!-- {{row[badge.badge_if] + badge.badge_value}} -->
                <Tooltip :class="badge.class_tooltip" :text="badge.badge_tooltip" :width="'auto'"
                  v-if="badge.badge_value == undefined">
                  <i :class="badge.badge_icon" :v-if="badge.badge_icon"> </i>

                  <span>{{ badge.badge_label }}</span>
                </Tooltip>

                <Tooltip :class="badge.class_tooltip" :text="badge.badge_tooltip" :width="'auto'" v-if="
                  badge.badge_value != undefined &&
                  row[badge.badge_if] == badge.badge_value
                ">
                  <i :class="badge.badge_icon" :v-if="badge.badge_icon"> </i>
                  <span>{{ badge.badge_label }}</span>
                </Tooltip>
              </div>
            </span>
          </td>
        </template>
      </tr>
    </tbody>
  </table>
</template>
<script>
import $ from "jquery";
import Email from "@/components/AccountCreation/Steps/Campaign/search/Email.vue";
import ContactOpportunities from "@/components/AccountCreation/Steps/Campaign/search/ContactOpportunities.vue";
import ContactStatus from "@/components/AccountCreation/Steps/Campaign/search/ContactStatus.vue";
import ContactsSituation from "@/components/Targets/ContactsSituation.vue";

import { mapState } from "vuex";

import Tooltip from "@/components/Common/Tooltip.vue";
import Loadingcircle from "./Loadingcircle.vue";
import LoadingSpinner from "../LoadingSpinner.vue";
import CampaignsOrder from "@/components/Common/CampaignsOrder.vue";
import StatsOrder from "@/components/Common/StatsOrder.vue";
import ClientActivity from "@/components/Common/ClientActivity.vue";
import ProgressStatus from "@/components/Common/ProgressStatus.vue";
import ImageSet from "@/components/Common/ImageSet.vue";
import ImageSetMultipleLines from "@/components/Common/ImageSetMultipleLines.vue";
import ImageSetClients from "@/components/Common/ImageSetClients.vue";
import moment from "moment";

export default {
  data() {
    return {
      flags: [
        { id: "fr", lang_id: 1, text: "fr.svg" },
        { id: "en", lang_id: 2, text: "us.svg" },
        { id: "es", lang_id: 3, text: "es.svg" },
        { id: "it", lang_id: 4, text: "it.svg" },
        { id: "pt", lang_id: 5, text: "pt.svg" }
      ],
      orderCount: 0,
      ccol: [],
      cdata: [],
      isopen: false,
      title: "ABCDEFGABCDEFGABCDEFGABCDEFGABCDEFGABCDEFG",
      inputField: []
    };
  },

  computed: {
    ...mapState({
      currentUser: state => state.authentication.user
    }),

    flagActually() {
      return id => {
        if (id) {
          const flag = this.flags.find(e => e.lang_id == id).text;
          return require("@/assets/images/flags/" + flag);
        } else {
          if (this.onBoarding.lang != "") {
            const flag = this.flags.find(
              e => e.lang_id == this.onBoarding.language_id
            ).text;
            return require("@/assets/images/flags/" + flag);
          } else {
            return require("@/assets/images/flags/fr.svg");
          }
        }
      };
    },

    formatLabel() {
      return (label, maxText) => {
        const labelModified =
          label.length > 40 ? label.substr(0, maxText) + "..." : label;
        return labelModified;
      };
    },

    imageIcon() {
      return value => {
        return require("@/assets/images/" + value);
      };
    },

    labelValue() {
      return (value, col, row) => {
        if (col.colors.find(el => el.id == value)) {
          return col.colors.find(el => el.id == value).label;
        } else {
          return row ? row : "...";
        }
      };
    },

    bgColor() {
      return (value, col) => {
        if (col.colors.find(el => el.id == value)) {
          return col.colors.find(el => el.id == value).bgColor;
        } else {
          return "black";
        }
      };
    },
    textColor() {
      return (value, col) => {
        if (col.colors.find(el => el.id == value)) {
          return col.colors.find(el => el.id == value).textColor;
        } else {
          return "white";
        }
      };
    },
    fontSize() {
      return (value, col) => {
        if (col.colors.find(el => el.id == value)) {
          let element = col.colors.find(el => el.id == value);
          return element.fontSize ? element.fontSize : "12px";
        } else {
          return "12px";
        }
      };
    }
  },
  components: {
    Tooltip,
    Email,
    ContactOpportunities,
    ContactStatus,
    Loadingcircle,
    LoadingSpinner,
    CampaignsOrder,
    ClientActivity,
    StatsOrder,
    ContactsSituation,
    ProgressStatus,
    ImageSet,
    ImageSetClients,
    ImageSetMultipleLines,
  },
  props: {
    notselect: {
      type: Boolean,
      required: false,
      default: false
    },
    allpageselected: {
      type: Boolean,
      required: false,
      default: false
    },
    allselected: {
      type: Boolean,
      required: false,
      default: false
    },
    customColumns: {
      type: Array,
      required: false
    },
    checkbox: {
      type: Boolean,
      required: false,
      default: false
    },
    headers: {
      type: Array,
      required: true
    },
    cols: {
      type: Array,
      required: true
    },
    model: {
      type: [Object, Array],
      default: () => ({
        imported: false,
        refreshlist: false,
        selectfirst: false
      })
    },
    campaignid: String,
    data: {
      type: Array,
      required: true
    },
    sizes: {
      type: Array,
      required: false,
      default: () => {
        [];
      }
    },
    myvalues: {
      type: Array,
      required: false
    },
    fieldsLoading: {
      type: Boolean,
      default: false
    }
  },
  created() {
    if (this.customColumns) {
      let ccol = [];
      this.customColumns.forEach(element => {
        if (element) this.ccol.push(element.label);
      });
    }

    if (this.model.selectedIds == undefined) this.model.selectedIds = [];
    if (this.model.excludedIds == undefined) this.model.excludedIds = [];
  },
  methods: {
    formatDate(fecha) {
      return moment(fecha).format("YYYY-MM-DD");
    },

    notesByLevel(level){
      if(level >= 1 && level <= 4){
        return 'bg bg-danger text-white text-center';
      }else if(level >= 5 && level <= 7){
        return 'bg bg-warning text-white text-center';
      }else{
        return 'bg bg-success text-white text-center';
      }
    },
    getColorFinished(order){
      if(order.finished == 1 && order.total_tasks == 0) 
        return 'bg-danger';
      else if(order.total_tasks == 0)
        return 'bg-warning';
      return 'bg-success';
    },
    change123(id) {
      console.log(this.inputField);
      this.model.manualTestFields[id] = this.inputField[id];
    },
    getHtmlContent(row, col) {
      if (row[col.value2]) {
        return (
          this.labelValue(
            this.getValue(row, col),
            col,
            this.getValue(row, col)
          ) +
          " " +
          "(" +
          row[col.value2] +
          ")"
        );
      } else {
        let colaux = col.colors.find(el => el.id == this.getValue(row, col));
        if (colaux && colaux.label) {
          return colaux.label;
        }
        return "";
      }
    },
    getIcon(image) {
      return "@/assets/images/icon_agenda.png";
      //return `<img class="rounded-circle" :src="${image}"   alt="" srcset="" width="18px">`
    },
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },
    evalIf(row, value_multiple_if) {
      let result = true;
      value_multiple_if.forEach((v, i) => {
        if (v.condition == "null") {
          if (row[v.value]) {
            result = false;
          }
        } else {
          if (Array.isArray(v.condition)) {
            if (!v.condition.includes(row[v.value])) {
              result = false;
            }
          } else {
            if (v.condition != row[v.value]) {
              result = false;
            }
          }
        }
      });
      return result;
    },
    emailLock() {
      return (
        this.currentUser.role_id == 4 &&
        !["4", "5"].includes(this.currentUser.plan_id)
      );
    },
    hasPermissionColumn(colg) {
      return (
        colg[0] == undefined ||
        colg[0].role_id == undefined ||
        colg[0].role_id == this.currentUser.role_id
      );
    },
    calcPorcentage(row, total, fraction) {
      if (fraction == "setting" && row[total] > 0) {
        //console.log("fraction", fraction, "tota", total);
        return 100;
      }
      if (row[total] == 0 || row[fraction] == 0) {
        return 0;
      }
      return parseInt((row[fraction] / row[total]) * 100);
    },
    orderBy(field, order) {
      let orderby = {
        field: field,
        order: order
      };
      this.$emit("orderBy", orderby);
    },
    isFacebook(domain) {
      if (domain !== null) return domain.includes("facebook");
      else return false;
    },
    permissionFront() {
      return (
        (this.currentUser.team_role_id == undefined ||
          this.currentUser.team_role_id != 3) &&
        this.currentUser.role_id != 4
      );
    },
    emitnow(col, value, index) {
      //console.log(col);
      if (!value) {
        value = index;
      }
      if (col.filter_emit !== undefined) {
        value = col.filter_emit;
      }
      //console.log(value);
      if (col.action !== undefined) {
        this.$emit(col.emit, col.action, value);
      } else {
        this.$emit(col.emit, value);
      }
    },
    getlocations2(loc) {
      loc = JSON.parse(loc);
      loc = loc.join("|");
      loc = loc;
      return loc;
    },
    getSalaries(salaries) {
      if (salaries >= 1 && salaries <= 10) {
        return "1-10";
      }
      if (salaries >= 10 && salaries <= 50) {
        return "10-50";
      }
      if (salaries >= 50 && salaries <= 200) {
        return "50-200";
      }
      if (salaries >= 200 && salaries <= 500) {
        return "200-500";
      }
      if (salaries >= 500 && salaries <= 1000) {
        return "500-1000";
      }
      if (salaries >= 1000 && salaries <= 5000) {
        return "1000-5000";
      }
      if (salaries >= 5000 && salaries <= 10000) {
        return "5000-10000";
      }
      if (salaries >= 10000 && salaries <= 100000) {
        return "10000-100000";
      }

      if (salaries) {
        return "+100000";
      } else return "-";
    },
    gotoLink(type, link) {
      if (type == "link" && link !== undefined && link) {
        window.open(link, "_blank");
      }
    },
    getValue(row, col, tooltip) {
      let value = col.value;

      if (tooltip) {
        value = col.tooltip;
      }


      if (col.type === "itemBadge") return row[col.value];
      if (col.type === "status") return row[col.value];
      if (col.type === "listBadges") return row[col.value];

      if (col.show_text === "false") return "";

      if (col.type == "condition") {
        if (col.value_if == row[col.value]) {
          return col.label;
        }
        return "";
      }

      if (col.getvalue) {
        value = "";
        if (row[col.value]) {
          this.myvalues.forEach(thevalue => {
            if (thevalue.id == row[col.value]) {
              value = thevalue.name;
              return;
            }
          });
        }

        return value;
      }

      if (col.type == "link" && col.value_label && row[col.link]) {
        value = col.value_label;
        return value;
      }

      if (col.filter) {
        value = this.$options.filters[col.filter](row[value]);
        return value;
      }

      if (col.type == "days") {
        let result = [];
        let days = row[value].split(",");
        days.forEach(element => {
          result.push(this.$t("lang.sending_days." + element));
        });
        return result.join(", ");
      }

      if (col.value == "salaries") {
        return this.getSalaries(row[value]);
      }

      if (col.translate !== undefined && col.translate) {
        return this.$t(col.translate + "." + row[value]);
      }

      if (col.value2 !== undefined && row[value]) {
        if (row[value][col.value2]) return row[value][col.value2];
      }

      if (row[value]) return row[value];
      else return col.value_empty;
    },
    closeCols() {
      this.isopen = false;
    },
    openCols() {
      this.isopen = true;
    },
    isAllActive() {
      if (this.allselected == true || this.allpageselected == true) {
        return "checked";
      }
    },
    activeAll() {
      this.data.forEach(element => {
        if (this.model.selectedIds.indexOf(element.id) == -1) {
          this.model.selectedIds.push(element.id);
        }
      });
    },
    deactiveAll() {
      this.model.selectedIds = [];
      this.model.allselected = false;
      this.model.allpageselected = false;
      this.$forceUpdate();
    },
    selectAll() {
      this.model.excludedIds = [];
      this.model.selectedIds = [];
      this.model.allselected = true;
      this.model.allpageselected = false;
      this.activeAll();
    },
    selectAllPage() {
      this.model.selectedIds = [];
      this.model.excludedIds = [];
      this.model.allselected = false;
      this.model.allpageselected = true;
      this.activeAll();
    },

    getRowValues(indexColumn, indexBusinessContact) {
      let custom_val = this.model.contacts.list[indexBusinessContact]
        .custom_values;
      let custom_cols = this.model.contacts.list[indexBusinessContact]
        .custom_columns;

      if (custom_val == null) {
        custom_cols = [];
        custom_val = [];
        this.customColumns.forEach((element, index) => {
          custom_cols.push(index);
          custom_val.push(" ");
        });
        for (let i = 0; i < custom_cols.length; i++) {
          if (custom_cols[i] == indexColumn) {
            if (custom_val[i]) {
              return custom_val[i];
            } else {
              return false;
            }
          }
        }
      } else {
        if (custom_val !== null) {
          custom_val = custom_val.split(",");
          custom_cols = custom_cols.split(",");
          for (let i = 0; i < custom_cols.length; i++) {
            if (custom_cols[i] == indexColumn) {
              if (custom_val[i]) {
                return custom_val[i];
              } else {
                return false;
              }
            }
          }
        }
      }
      return false;
    },
    isOpenClass(index) {
      if (this.isopen && this.customColumns[index + 1] == undefined) {
        return "opened openedlast";
      }

      if (!this.isopen) {
        return "closed";
      }

      return "opened";
    },
    toggleAllPages() {
      if (this.model.noselectall) {
        this.$swal({
          type: "warning",
          title: this.$t("lang.planfeatures.planbusinesstitle"),
          html: this.$t("lang.planfeatures.planbusiness"),
          showCancelButton: true,
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          confirmButtonText: this.$t("lang.button.contactus"),
          cancelButtonText: this.$t("lang.button.cancel")
        }).then(result => {
          if (result.value == true) {
            window.open("mailto:entreprise@oliverlist.com", "_blank");
            // this.$router.push('/upgrade');
          }
        });
        return;
      }

      if (this.model.allselected == false) {
        this.selectAll();
      } else {
        this.deactiveAll();
      }
      this.$forceUpdate();
      this.$emit("toggleItem");
    },
    toggleAll() {
      if (this.model.allpageselected == false) {
        this.selectAllPage();
      } else {
        this.deactiveAll();
      }
      this.$forceUpdate();
      this.$emit("toggleItem");
    },
    isActive(id) {
      if (this.model.selectedIds && this.model.excludedIds) {
        return (
          this.model.selectedIds.indexOf(id) > -1 &&
          this.model.excludedIds.indexOf(id) == -1
        );
      }
    },
    orderActive(field) {
      let header = this.headers.map(header => {
        if (header.orderby == true && header.field != field) {
          header.orderby = false;
        }
        if (header.field == field) {
          header.orderby = true;
        }
      });
    },
    toggleItem(id, status) {
      if (this.notselect) {
        return;
      }

      this.allpageselected = false;
      if (this.isActive(id)) {
        this.model.selectedIds = this.model.selectedIds.filter(c => c != id);
        this.model.excludedIds.push(id);
      } else {
        this.model.excludedIds = this.model.excludedIds.filter(c => c != id);
        this.model.selectedIds.push(id);
      }
      this.$forceUpdate();
      this.$emit("toggleItem");
      this.$emit("updateModel", this.model);
    },

    handleType2(col, row) {
      if (col.type2 == "emit") {
        console.log("Here", row);
        this.$emit(col.emit, row);
      }
      if (col.type == "link") {
        this.gotoLink(col.type, row.link);
      }
    },
  evaluateCondition(col, row) {
    if (!col.condition || !col.value_if) return false;

    try {
      const value = row[col.value_if];
      // Creamos una función dinámica que recibe el valor como parámetro
      const fn = new Function('value', `return ${col.condition.replaceAll(col.value_if, 'value')}`);
      return fn(value);
    } catch (e) {
      console.error('Error evaluando condición:', col.condition, e);
      return false;
    }
  },
    convertToPercentage(value) {
      const numericValue = parseInt(value);
      return `${numericValue * 20}%`;
    },
    taskOpenHoursClass(task_open_hours) {
      if (task_open_hours < 24) {
        return "badge-warning";
      } else if (task_open_hours < 12) {
        return "badge-warning";
      }
      return "badge-danger";
    }
  }
};
</script>

<style scoped>
.icon-small {
  font-size: 0.8rem !important;
}

.w100p {
  width: 100px;
}

.overflowtable>span {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
}

.ellipsis {
  text-overflow: ellipsis;
}

.overflowhide>span {
  overflow: hidden;
  white-space: nowrap;
  cursor: pointer;
}

.overflowtable:hover {
  position: relative;
  padding: 0;
  vertical-align: inherit;
  text-align: left;
}

.overflowtable:hover>span {
  cursor: pointer;
  overflow: inherit;
  width: 100% !important;
  z-index: 999;
  position: absolute;
  border: 0;
  margin-top: -12px;
  margin-left: 12px;
  text-align: left;
  padding: 0;
  max-width: 100%;
  white-space: normal;
  background: rgb(236 236 236);
}

tr.table-primary .overflowtable:hover>span {
  background: #b7b9f6;
}

.noselect {
  -webkit-touch-callout: none;
  /* iOS Safari */
  -webkit-user-select: none;
  /* Safari */
  -khtml-user-select: none;
  /* Konqueror HTML */
  -moz-user-select: none;
  /* Old versions of Firefox */
  -ms-user-select: none;
  /* Internet Explorer/Edge */
  user-select: none;
  /* Non-prefixed version, currently
                                  supported by Chrome, Edge, Opera and Firefox */
}

.overflowtable:hover>span>span {}

#mytable .closed {
  display: none;
}

#mytable .opened {
  -webkit-animation: fadeIn 0.4s;
  animation: fadeIn 0.4s;
}

#mytable .openedlast {
  border-right: 2px solid #dee2e6;
}

/* .table {
  width: auto !important;
} */
table {
  width: 100%;
}

.label-hover {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 100%;
}

.label-hover:hover {
  white-space: normal;
  overflow: visible;
  text-overflow: clip;
}

select.no-arrow {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: none !important;
}
</style>
