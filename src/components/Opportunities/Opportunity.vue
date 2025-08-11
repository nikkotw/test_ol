<template>
  <section class="ml-0 pl-0 info w-100 col-sm-12">
    <main :class="fullView ? 'main' : 'col-12 p-0'">
      <Modal :resizable="true" :scrollable="true" :max-width="700" height="auto" width="80%" style="z-index: 10"
        class="modal-preview p-4" name="newcontact">
        <div class="m-4" v-if="opportunity">
          <NewBusinessContact @refresh="refresh()" :business="opportunity.business"
            :client_id="opportunity.link.client_id" :link_id="opportunity.link.id">
          </NewBusinessContact>
        </div>
      </Modal>

      <LoadingOliver v-if="loading" />
      <div :class="fullView ? 'pt-5' : ''" v-else>
        <div v-if="
          (adminTeam() || !permissionFront()) &&
          opportunity.link.link_status_id == 8 &&
          opportunity.link.link_status_reason_id == 34
        " class="p-2 m-3 rounded bg-danger">
          <small class="text-white">{{ $t("lang.refuse.refusewarning") }}
          </small>
        </div>
        <div v-if="
          (adminTeam() || !permissionFront()) &&
          opportunity.link.link_status_id == 8 &&
          opportunity.link.link_status_reason_id == 35
        " class="p-2 m-3 rounded bg-warning">
          <small class="text-white">{{ $t("lang.refuse.absent") }} </small>
        </div>

        <modal :resizable="true" :scrollable="true" :max-width="700" height="auto" width="80%" style="z-index: 10"
          class="modal-preview p-4" name="calendar">
          <div class="p-4 my-4 text-center text-secondary">
            <div class="mb-4">
              <h4>Create a meeting with:</h4>
              <select v-model="currentBusinessContact" @change="getSpeach(false)" class="form-control">
                <option v-for="(status, i) in opportunity.business_contacts" :key="status.id" :value="status">
                  {{ status.name }} ( {{ status.email }})
                </option>
              </select>
            </div>
            <div v-if="!checkCalendly()">
              <EmbedCalendar v-if="opportunity.link.user_id" :currentBusinessContact="currentBusinessContact"
                :businessName="opportunity.business.name" :user_id="opportunity.link.user_id"
                :link_hash="getLinkId()" />
            </div>

            <div v-if="checkCalendly()">
              <iframe :src="opportunity.campaignTokens.my_calendar_link.value" frameborder="0"
                style="width: 100%; height: 1000px"></iframe>
            </div>
          </div>
        </modal>

        <modal name="aiscript" v-if="fromAdminTasks || currentUser.role_id == 1 || isBdrUser" class="modal-preview p-4"
          :resizable="true" height="auto" width="100%" :scrollable="true" :max-width="700" style="z-index: 10">
          <div class="p-4 my-4 text-center text-secondary">
            <!-- <div v-if="!pushButton">
              <p v-if="currentTask">
                {{ getDescription(currentTask.title) }}
              </p>
              <h3>AI Script</h3>
              <select v-model="currentBusinessContact"  @change="getSpeach(false)" class="form-control">
                <option
                  v-for="(status, i) in opportunity.business_contacts"
                  :key="status.id"
                  :value="status"
                >
                  {{ status.name }} ( {{ status.email }})
                </option>
              </select>

              <button
                v-if="!checkLoading"
                class="btn btn-primary mt-4"
                @click="
                  answersIndex = 99;
                  getSpeach(false);
                "
                :disabled="!currentBusinessContact"
              >
                Generate AI Script
              </button>
            </div> -->

            <!-- <LoadingSpinner v-if="loadingspeach" /> -->

            <!--  Cabezera -->
            <div class="row" v-if="pushButton">
              <div class="col-md-8 text-left">
                <div class="d-flex flex-row">
                  <img :src="existAvatarEnterprice" alt="" class="mr-3 headerModalImg" />
                  <div>
                    <span>{{ $t("lang.label.represented_for") }} :</span>
                    <h4 class="font-weight-bold m-0">
                      {{ opportunity.link.c_name }}
                    </h4>
                    <small class="text-primary"><a :href="opportunity.link.website" target="_blank">{{
                      opportunity.link.website
                    }}</a></small>
                    <div></div>
                  </div>
                  <span>
                    <small class="font-weight-bold">
                      {{
                        showMore
                          ? opportunity.link.short_description
                          : truncatedText
                      }}
                    </small>
                    <button v-if="
                      opportunity.link.short_description != null &&
                      opportunity.link.short_description.length > limit
                    " @click="toggleExpand" :class="showMore
                          ? 'btn btn-danger ml-2 py-0 px-2'
                          : 'btn btn-primary ml-2 py-0 px-2'
                        ">
                      <i :class="showMore ? 'icon-minus' : 'icon-plus'"></i>
                    </button>
                  </span>
                </div>
              </div>
              <div v-if="prospector" class="col-md-4 d-flex justify-content-end">
                <div class="px-5 text-left">
                  <span>{{ $t("lang.label.email_send_for") }} :</span>
                  <h5 class="font-weight-bold m-0">
                    {{ prospector.label_from }}
                  </h5>
                  <small>{{ prospector.email }}</small>
                </div>
              </div>
            </div>
            <hr />

            <!-- 📌 Menú de Opciones -->
            <div class="row py-3 mt-3" v-if="pushButton">
              <div class="col-3">
                <div class="my-2">
                  <select :key="refreshButtonAI" v-model="selectedBusinessContact" @change="changeBusiness(false)"
                   :disabled="contactsFiltered.length <= 1"
                    class="form-control">
                    <option v-for="status in contactsFiltered" :key="status.id" :value="status">
                      {{ status.name }} ( {{ status.email }})
                    </option>
                  </select>
                  <div class="w-100 text-center p-2 mt-3" v-if="selectedBusinessContact">
                    <!-- <img :src="opportunity.business.avatar ? opportunity.business.avatar : '@/assets/images/emptyperson.png'" alt="contact" class="rounded-circle headerModalImg" /> -->
                    <img src="@/assets/images/emptyperson.png" alt="contact"
                      class="rounded-circle mb-2 headerModalImg" />
                    <strong>
                      <h5 class="mb-1">{{ selectedBusinessContact.name }}</h5>
                    </strong>
                    <div class="mb-2">
                      <small>
                        <h6 class="m-0">
                          {{ selectedBusinessContact.job }}
                        </h6>
                      </small>
                      <div class="mb-1">
                        <span>
                          <h6 class="m-0">
                            {{ opportunity.business.name }}
                          </h6>
                        </span>
                      </div>
                      <div class="d-flex flex-row justify-content-center">
                        <img v-if="opportunity.business.logo" :src="opportunity.business.logo" alt="icon-logo"
                          class="mr-2 rounded bodyModalIcon" />
                        <p>{{ opportunity.business.alias }}</p>
                      </div>
                    </div>
                    <div>
                      <button v-if="selectedBusinessContact.phone" class="btn btn-success px-4 mb-3" @click="call()">
                        <small><i class="icon-phone"></i>
                          {{ selectedBusinessContact.phone }}</small>
                        <br />{{ $t("lang.task.start_call") }}
                      </button>
                      <div v-if="hasPhones">
                        <button v-for="(phone, index) in phoneList" :key="index" class="btn btn-success px-4 mb-3"
                          @click="call(phone)">
                          <small><i class="icon-phone"></i>
                            {{ phone.trim() }}</small><br />
                          {{ $t("lang.task.start_call") }}
                        </button>
                      </div>

                      <span v-if="
                        !selectedBusinessContact.event_phone &&
                        !selectedBusinessContact.phone
                      " class="text-danger">
                        <button @click="findPhoneNumber(selectedBusinessContact)" class="btn btn-sm btn-primary">
                          {{
                            loadingPhone
                              ? "Searching...Please wait"
                              : "Find phone number"
                          }}
                        </button>
                      </span>
                    </div>
                  </div>
                  <hr class="m-0" />
                </div>
                <div class="card">
                  <div class="list-group">
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 99"
                      :class="answersIndex == 99 ? 'active' : ''">
                      Main Script
                    </a>
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 0"
                      :class="answersIndex == 0 ? 'active' : ''">
                      Je ne suis pas intéréssé
                      <span v-if="this.openAiAnswers[1].loading"
                        class="loadingres spinner-border loading-spinner ml-2"></span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 1"
                      :class="answersIndex == 1 ? 'active' : ''">
                      Envoyez-moi un e-mail
                      <span v-if="this.openAiAnswers[2].loading"
                        class="loadingres spinner-border loading-spinner ml-2"></span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 2"
                      :class="answersIndex == 2 ? 'active' : ''">
                      Numéro de téléphone ?
                      <span v-if="this.openAiAnswers[3].loading"
                        class="loadingres spinner-border loading-spinner ml-2"></span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 3"
                      :class="answersIndex == 3 ? 'active' : ''">
                      Je rentre en réunion
                      <span v-if="this.openAiAnswers[4].loading"
                        class="loadingres spinner-border loading-spinner ml-2"></span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 4"
                      :class="answersIndex == 4 ? 'active' : ''">
                      Nous faisons cela en interne
                      <span v-if="this.openAiAnswers[5].loading"
                        class="loadingres spinner-border loading-spinner ml-2"></span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action" @click="answersIndex = 5"
                      :class="answersIndex == 5 ? 'active' : ''">
                      Je ne suis pas la bonne personne
                      <span v-if="this.openAiAnswers[6].loading"
                        class="loadingres spinner-border loading-spinner ml-2"></span>
                    </a>
                    <!-- <a href="#" class="list-group-item list-group-item-action"
                    @click="answersIndex = 6"
                    :class="answersIndex == 6 ? 'active' : ''">
                    Calendar
                  </a> -->
                  </div>
                </div>
              </div>

              <!-- 📌 Texto del Script -->
              <div class="col-5">
                <div class="card p-3">
                  <div v-if="answersIndex != 6 && !checkLoading && !loadingSpeach">
                    <pre> {{ getOpenAiResult() }}</pre>
                  </div>
                  <div class="w-50 p-2 m-2" v-else>
                    <span class="loadingres spinner-border loading-spinner ml-2"></span>
                  </div>

                  <!-- <button
                    class="btn btn-sm btn-success"
                    @click="getSpeach()"
                    v-if="
                      !openprompt &&
                      pushButton &&
                      currentUser.role_id == 1 &&
                      answersIndex != 6
                    "
                  >
                    View Prompt
                  </button> -->

                  <strong
                    v-if="
                      !checkLoading &&
                      !getOpenAiPrompt() &&
                      opportunity.link.userBilling
                    "
                    class="text-danger"
                    ><i class="icon icon-warning"></i> The prompt for
                    opportunities in
                    {{  getLanguage(opportunity.link.userBilling.language_id) }}
                    language has not yet been configured. Please inform the
                    person in charge of this.</strong>

                  <div v-if="openprompt">
                    <h3>Prompt</h3>
                    <pre>{{ getOpenAiPrompt() }}</pre>
                  </div>
                </div>
              </div>

              <!-- 📌 Calendario -->
              <div class="col-4">
                <div class="card p-3">
                  <div v-if="!checkCalendly()">
                    <EmbedCalendar v-if="opportunity.link.user_id" :currentBusinessContact="currentBusinessContact"
                      :businessName="opportunity.business.name" :user_id="opportunity.link.user_id"
                      :link_hash="getLinkId()" />
                  </div>

                  <div v-if="checkCalendly()">
                    <iframe :src="opportunity.campaignTokens.my_calendar_link.value" frameborder="0"
                      style="width: 100%; height: 1000px"></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </modal>

        <!-- Opciones para admin tareas -->
        <div class="d-flex mx-3 px-2 py-2" v-if="fromAdminTasks" :style="'background-color:' +
          getTemperatureBgColors('bg') +
          '; color:' +
          getTemperatureBgColors('text')
          ">
          <div class="mb-1 h6 d-flex align-items-center" v-if="opportunity.business">
            <img v-if="opportunity.business.logo" class="mx-3 rounded-circle shadow" :src="opportunity.business.logo"
              height="50px" />
            {{ opportunity.business.name }}
            <span class="ml-2 cursor-pointer" v-if="opportunity.link.id" @click="openOpportunity(opportunity.link.id)">
              ( {{ opportunity.link.id }} )
            </span>
          </div>
          <div class="mx-4 d-flex flex-fill justify-content-between">
            <div class="d-flex flex-column">
              <!-- <p class="font-weight-bold">Situation</p>
              <p v-if="currentTask">
                {{ getDescription(currentTask.title) }}
              </p> -->
              <button :disabled="!currentTask" class="btn btn-primary mt-2 ml-2" @click="
                openModal('aiscript', true),
                getSpeach(false),
                (answersIndex = 99)
                " v-if="getPromptType()">
                {{ $t("lang.button.start_task") }}
              </button>
            </div>

            <div class="d-flex align-items-center">
              <!-- <button
                class="btn btn-primary border px-4 mr-2 "
                type="button"
                aria-haspopup="true"
                aria-expanded="false"
                @click="getMoreTasks()"
              >
                <i class="py-2 mr-2 icon-checkmark"></i>
                SKIP TASK
              </button> -->
              <button class="btn btn-primary border px-4 mr-5 dropdown-toggle" type="button" :disabled="!currentTask"
                id="dropdownMenuButton" aria-haspopup="true" ref="btnMenu" aria-expanded="false" data-toggle="dropdown">
                <i class="py-2 mr-2 icon-checkmark"></i>
                Done
              </button>

              <div class="dropdown-menu text-center dropdown-menu-right dropdown-menu-custom"
                aria-labelledby="dropdownMenuButton">
                <div v-if="
                  optionTask === 2 ||
                  optionTask === 3 ||
                  optionTask === 4 ||
                  optionTask === 6 ||
                  (optionTask === 1 && eventSaveLoading) ||
                  (optionTask === 7 && eventSaveLoading) ||
                  (optionTask === 8 && eventSaveLoading) ||
                  (optionTask === 9 && eventSaveLoading) ||
                  (optionTask === 5 && eventSaveLoading)
                ">
                  <div class="d-flex align-items-center justify-content-center" v-if="eventSaveLoading"
                    style="height: 300px">
                    <Loadingcircle :paramloading="paramloading" />
                  </div>

                  <ActivityActionPopup v-else :linkId="opportunity.link.id" :currentTaskFound="currentTaskFound"
                    :optionTask="optionTask" :selectedBusinessContact="selectedBusinessContact"
                    :businessContactsFiltered="contactsFiltered" @closeFormEvent="closeFormEvent"
                    @getMoreTasks="getMoreTasks" />
                </div>
                <div v-else>
                  <a @click.stop="registerTask(1)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-success">
                      Meeting Booked !
                    </p>
                  </a>
                  <a @click.stop="registerTask(2)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-warning">
                      {{ $t("lang.menu.call_back") }}
                    </p>
                  </a>
                  <a @click.stop="registerTask(3)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-warning">
                      {{ $t("lang.menu.no_answer") }}
                    </p>
                  </a>
                  <a @click.stop="registerTask(4)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-warning">
                      {{ $t("lang.menu.no_phone") }}
                    </p>
                  </a>
                  <a @click.stop="registerTask(6)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-warning">
                      {{ $t("lang.menu.neutral") }}
                    </p>
                  </a>
                  <a @click.stop="registerTask(7)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-danger">
                      {{ $t("lang.menu.out_of_scope") }}
                    </p>
                  </a>
                  <a @click.stop="registerTask(8)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-danger">
                      {{ $t("lang.menu.out_of_scope_company") }}
                    </p>
                  </a>
                  <a @click.stop="registerTask(9)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-danger">
                      {{ $t("lang.menu.wrong_number") }}                      
                    </p>
                  </a>                  
                  <a @click.stop="registerTask(5)" class="dropdown-item m-0 p-0" href="#">
                    <p class="m-1 p-2 text-white font-weight-bold bg-danger">
                      {{ $t("lang.menu.no_interest") }}
                    </p>
                  </a>
                </div>
              </div>
              <!-- <div class="mx-3 text-center">
                <p class="font-weight-bold">Progress</p>
                <Loadingcircle :paramloading="paramloading" v-if="loadingTaskTotals" />
                <p v-else>{{ tasksDone }} / {{ tasksTotal }}</p>
              </div> -->
            </div>
          </div>
        </div>

        <!-- Fin Opciones para admin tareas -->

        <RefuseOpportunity v-if="
          refuse &&
          opportunity.link.link_status_reason_id != 35 &&
          opportunity.link.link_status_reason_id != 34
        " @cancel="closeRefuse()" @refused="refused()"></RefuseOpportunity>

        <div class="contentCenter m-0 p-0">
          <div v-if="!refuse" class="row animated fadeIn fast mx-0">
            <div class="col-md-4 pt-2">
              <div v-if="!fromAdminTasks" class="w-100 small text-center py-1 rounded-lg my-2" :style="'background-color:' +
                getTemperatureBgColors('bg') +
                '; color:' +
                getTemperatureBgColors('text')
                ">
                {{ getTemperatureName() }}
              </div>
              <Tasks v-if="permissionFront()" :link="opportunity" @pendingTasks="pendingTasks($event)"
                @taskSelected="taskSelected($event)" :key="tasksKey" :fromAdminTasks="fromAdminTasks"
                :opportunity_id="opportunity_id" />

              <button class="my-2 w-100 btn btn-sm btn-danger" @click="
                openModal('aiscript', true),
                getSpeach(false),
                (answersIndex = 99)
                " v-if="currentUser.role_id == 1">
                AI Script
              </button>
              <span v-if="currentUser.role_id == 1 || isBdrUser"
                class="cursor-pointer w-100 mb-2 mt-2 btn-primary btn-sm btn text-white"
                @click="openModal('calendar', true)">
                <i class="icon-calendar mr-1"></i>Calendar
              </span>
              <button class="my-2 w-100 btn btn-sm btn-warning" @click="checkTasksandRemember(opportunity.link.id)"
                v-if="currentUser.role_id == 1">
                {{ $t("lang.button.delete_tasks") }}
              </button>
              <!-- ------ -->
              <div class="" v-if="permissionFront()">
                <!-- <div class="row h-40 px-4 m-0 h-30"> -->
                <div v-if="opportunity.link.bdr_name" class="btn-primary p-0 btn-sm btn-block text-center mb-2">
                  <img v-if="opportunity.link.bdr_avatar" class="mx-3 my-1 rounded-circle shadow d-inline" :src="opportunity.link.bdr_avatar
                      ? opportunity.link.bdr_avatar
                      : ''
                    " height="25px" />
                  <span>
                    {{ opportunity.link.bdr_name }}
                  </span>
                </div>

                <!-- v-else-if="user.team_role_id == 2 && (!isEventMeeting || opportunity.link.link_status_reason_id == 35)" -->
                <!-- <button
                  v-if="
                    user.team_role_id == 2 &&
                    (!isEventMeeting ||
                      opportunity.link.link_status_reason_id == 35) &&
                    (opportunity.link.bdr_user_id == null ||
                      opportunity.link.bdr_user_id != user.id) &&
                    !isViewAdminTask
                  "
                  class="btn btn-success btn-sm btn-block"
                  type="button"
                  @click="setUserBDR()"
                >
                  {{ $t("lang.button.takeopportunity") }}
                </button> -->
              </div>

              <div class="d-flex flex-column" style="border: 1px solid white; height: 100vh">
                <div class="" v-if="!isViewAdminTask">
                  <OportunityTopArea v-if="permissionFront()" :business="opportunity.business"
                    :businessContacts="opportunity.business_contacts" :status="opportunity.status"
                    :link="opportunity.link" :events="opportunity.events" :unlocked="opportunity.unlocked"
                    @doNotContactBusiness="doNotContactBusiness($event)"
                    @unsuscribeBusiness="unsuscribeBusiness($event)" @deleteBusiness="deleteBusiness($event)"
                    @positiveBusiness="positiveBusiness($event)" @negativeBusiness="negativeBusiness($event)"
                    @unlockContacts="unlockContacts($event)" @reloadOp="reloadOp($event)"
                    @reloadTasks="reloadTasks($event)" />
                </div>

                <div class="form-group card mt-4 py-3 mt-2" v-if="currentUser.role_id == 1">
                  <div class="">
                    <div class="col-12 mb-2">
                      <h6 class="col-form-label">
                        <i class="icon-calendar mr-1"></i>Insert an Event from
                        another Opportunity
                      </h6>
                    </div>
                    <div class="col-12">
                      <input type="text" class="form-control float-left w-auto" v-model="linkIdToAttach"
                        placeholder="Link ID" />
                      <button @click="attachEventToThisOpportunity()" :disabled="!linkIdToAttach"
                        class="btn btn-primary float-left ml-2">
                        Add
                      </button>
                    </div>
                    <div class="col-12 float-left mt-2">
                      <small class="col-form-label text-secondary">Insert link ID of the event opportunity that you want
                        to insert here.</small>
                    </div>
                  </div>
                </div>

                <!-- ----------------- -->
                <div class="flex-grow-1 overflow-auto mt-3">
                  <!-- <div class="mt-4 card p-2 rounded"> -->
                  <CompanyInfoOpportunity :business="opportunity.business"
                    :business_apollo="opportunity.business_apollo" />
                  <!-- </div> -->
                  <!-- && isBdrUser -->
                  <div class="mt-4 card p-2 rounded" v-if="permissionFront()">
                    <h6 class="mb-3 font-weight-bold">Client Information</h6>
                    <template v-if="clientStatusIsVisible">
                      <span class="mb-2 pl-2">
                        <i class="icon-flag mr-1"></i>
                        <small class="text-primary mr-2">
                          {{ opportunity.link.c_name }} -
                        </small>
                        <small class="text-success">
                          {{ clientStatusText }}
                        </small>
                      </span>

                      <small class="mb-2 pl-2">
                        <i class="icon-location mr-2"></i>
                        {{ opportunity.link.client_address }}
                      </small>

                      <span class="mb-2 cursor-pointer pl-2">
                        <i class="icon-desktop mr-2"></i>
                        <small class="text-primary">
                          {{ opportunity.link.website }}
                        </small>
                      </span>

                      <small class="mb-2 pl-2">
                        <i class="icon-users mr-2"></i>
                        {{ opportunity.link.num_employes }}
                      </small>

                      <small class="mb-2 pl-2">
                        <i class="icon-phone mr-2"></i>
                        {{ opportunity.link.primary_phone }}
                      </small>

                      <!-- <span
                        v-if="!fromAdminTasks"
                        class="mb-2 cursor-pointer pl-2"
                        @click="openModal('linkDescription', true)"
                      >
                        <i class="icon-file-text mr-2"></i>
                        <small class="text-primary">Show description</small>
                      </span>

                      <span
                        v-if="!fromAdminTasks"
                        class="mb-2 cursor-pointer pl-2"
                        @click="openModal('viewPitch', true)"
                      >
                        <i class="icon-menu mr-2"></i>
                        <small class="text-primary">View pitch</small>
                      </span> -->
                    </template>

                    <template v-if="opportunity.link.userBilling">
                      <h6 class="my-3 font-weight-bold pl-2">Manager</h6>
                      <small class="mb-2 pl-2">
                        <i class="icon-user mr-2"></i>
                        {{ opportunity.link.userBilling.name }}
                        {{ opportunity.link.userBilling.lastname }} ({{
                          opportunity.link.userBilling.email
                        }})
                      </small>

                      <span class="mb-2 pl-2">
                        <i class="icon-phone mr-2"></i>
                        {{ opportunity.link.userBilling.phone }}
                      </span>
                    </template>

                    <h6 class="my-3 font-weight-bold pl-2">Sale Team</h6>
                    <small class="mb-2 pl-2">
                      <i class="icon-user mr-2"></i>
                      {{ opportunity.link.owner_name }} ({{
                        opportunity.link.cn_email
                      }})
                    </small>

                    <template v-if="prospector">
                      <h6 class="my-3 font-weight-bold pl-2">
                        Oliverlist Business Developer
                      </h6>
                      <small class="mb-2 pl-2">
                        <i class="icon-user mr-2"></i>
                        {{ prospector.label_from }} ({{ prospector.email }})
                      </small>
                      <div class="my-1 pl-2">
                        <span class="w-100 cursor-pointer btn-primary btn text-white"
                          @click="openModal('calendar', true)">
                          <i class="icon-calendar mr-1"></i>Calendar
                        </span>
                        <br />
                        <small class="cursor-pointer mt-2 pt-2" @click="copyCalendarLink(getCalendarLink)"><i
                            class="icon icon-clipboard cursor-pointer mr-2 ml-3" :title="$t('lang.general.copytoclipboard') + ': Link'
                              "></i>{{ getCalendarLink }}
                        </small>
                      </div>
                      <div class="pl-2" v-if="
                        opportunity.link.id &&
                        opportunity.link.account_id &&
                        onlySales()
                      ">
                        <small class="ml-2">
                          <a target="_blank" class="text-primary cursor-pointer" :href="'/mycalendar/' +
                            opportunity.link.account_id +
                            '/' +
                            getLinkId() +
                            '/' +
                            opportunity.link.campaign_hash
                            "><i class="icon-calendar mr-1"></i>
                            https://app.oliverlist.com/mycalendar/{{
                              opportunity.link.id
                            }}
                          </a>
                          <i class="icon icon-clipboard cursor-pointer mr-2 ml-3" :title="$t('lang.general.copytoclipboard') + ': Link'
                            " @click="
                              copyCalendarLink(
                                opportunity.campaignTokens.my_calendar_link
                                  .value
                              )
                              "></i>
                        </small>
                      </div>

                      <div class="pl-2" v-if="opportunity.link.landing_link">
                        <small><a target="_blank" :href="opportunity.link.landing_link"
                            class="text-primary cursor-pointer">
                            <i class="icon-chrome mr-1"></i>Landing page</a>
                          <i class="icon icon-clipboard cursor-pointer mr-2 ml-3" :title="$t('lang.general.copytoclipboard') + ': Link'
                            " @click="
                              copyCalendarLink(opportunity.link.landing_link)
                              "></i>
                        </small>
                      </div>
                    </template>

                    <h6 class="mt-3 pl-2 font-weight-bold">
                      {{ $t("lang.column.campaign") }}
                    </h6>
                    <small class="pl-2">{{
                      opportunity.link.campaign_name
                    }}</small>
                  </div>

                  <div class="mt-4 card p-2 rounded" v-else>
                    <h6 class="mb-1">{{ $t("lang.column.owner") }}</h6>
                    <small>{{ opportunity.link.owner_name }} ({{
                      opportunity.link.cn_email
                    }})</small>
                  </div>
                  <div class="mt-4 card p-2 rounded" v-if="
                    opportunity.link.target_id &&
                    hasPermissions('AgencyBilling')
                  ">
                    <h6 class="mb-1">{{ $t("lang.label.order") }}</h6>
                    <small>
                      <a class="text-primary" target="_blank" :href="'/orders/' + opportunity.link.target_id">{{
                        opportunity.link.target_name }}
                      </a>
                    </small>
                  </div>

                  <OpportunityContact :business="opportunity.business" :businessContacts="opportunity.business_contacts"
                    :link="opportunity.link" :status="opportunity.status" :unlocked="opportunity.unlocked"
                    @unlockContacts="unlockContacts($event)" @changeBusinessContactStatusByLinkId="
                      changeBusinessContactStatusByLinkId($event)
                      " @unsubscribeContact="unsubscribeContact($event)" />

                  <div class="mt-3">
                    <button class="w-100 btn-primary btn border-0" @click="openModal('newcontact')" v-if="
                      (!hasPermissions('adminClients') &&
                        (adminTeam() || !permissionFront())) ||
                      currentUser.role_id == 1
                    ">
                      <i class="icon-plus"></i>
                      {{ $t("lang.label.addcontacts") }}
                    </button>
                  </div>

                  <button class="mt-4 btn btn-outline-primary w-100 text-center" :disabled="opportunity.link.activerefuse == '1' || !loadEvent
                    " v-if="
                      !hasPermissions('adminClients') &&
                      (adminTeam() || !permissionFront()) &&
                      !(
                        opportunity.link.link_status_reason_id == 34 ||
                        opportunity.link.link_status_reason_id == 35
                      )
                    " @click="refuse = true">
                    <Tooltip class="text-center w-100" :text="opportunity.link.activerefuse == '1'
                        ? $t('lang.opportunities.refuse')
                        : ''
                      " :width="'auto'">
                      {{ $t("lang.refuse.button") }}
                    </Tooltip>
                  </button>

                  <button class="mt-4 btn btn-outline-primary w-100 text-center" :disabled="opportunity.link.activeabsent == '1' ||
                    !salesCalendarActivated()
                    " v-if="
                      !hasPermissions('adminClients') &&
                      (adminTeam() || !permissionFront()) &&
                      !(
                        opportunity.link.link_status_reason_id == 34 ||
                        opportunity.link.link_status_reason_id == 35
                      )
                    " @click="openModal('absent')">
                    <Tooltip class="text-center w-100" :text="opportunity.link.activeabsent == '1'
                        ? $t('lang.opportunities.absent')
                        : !salesCalendarActivated()
                          ? $t('lang.opportunities.absentnocalendar')
                          : ''
                      " :width="'auto'">
                      {{ $t("lang.refuse.absent") }}
                    </Tooltip>
                  </button>

                  <button class="mt-4 btn btn-outline-primary w-100" v-if="
                    opportunity.link.link_status_reason_id == 34 ||
                    opportunity.link.link_status_reason_id == 35
                  " @click="valide()">
                    {{ $t("lang.label.setasvalidopportunity") }}
                  </button>
                </div>
              </div>

              <modal name="absent" class="modal-preview p-4" :resizable="true" height="auto" width="50%"
                :scrollable="true" :max-width="400" style="z-index: 10">
                <div class="p-4 text-center">
                  <h2>{{ $t("lang.label.attention") }}</h2>
                  <p>{{ $t("lang.refuse.callplease") }}</p>
                  <div class="card m-4 text-center p-4">
                    <h5 class="text-primary">{{ questions.name }}</h5>
                    <div v-for="q in questions.questions_and_answers">
                      <h5 class="text-primary">
                        {{ q.question }}: {{ q.answer }}
                      </h5>
                    </div>
                    <div></div>
                    <div>
                      <div>
                        <input type="checkbox" class="mr-2 cursor-pointer" value="true" v-model="notcall" /><small
                          class="mr-3 icantcall">{{
                            $t("lang.refuse.notcall")
                          }}</small>
                      </div>
                    </div>
                  </div>
                  <div>
                    <button class="btn btn-primary" :disabled="!validateCall()" v-if="
                      (adminTeam() || !permissionFront()) &&
                      !(
                        opportunity.link.link_status_reason_id == 34 ||
                        opportunity.link.link_status_reason_id == 35
                      )
                    " @click="absentContact()">
                      {{ $t("lang.button.ok") }}
                    </button>
                    <button class="ml-4 btn btn-danger" @click="closeModal('absent')">
                      {{ $t("lang.button.cancel") }}
                    </button>
                  </div>
                </div>
              </modal>

              <modal name="linkDescription" class="modal-preview p-4" :resizable="true" height="auto" width="50%"
                :scrollable="true" :max-width="400" style="z-index: 10">
                <div class="p-4 text-left">
                  <h4 class="my-3 text-center text-primary">
                    Description {{ opportunity.link.c_name }}
                  </h4>

                  <h6 class="my-3 font-weight-bold">Seo Description</h6>

                  <p>
                    {{ opportunity.link.seo_description }}
                  </p>

                  <h6 class="my-3 font-weight-bold">Short Description</h6>

                  <p v-html="convertTextToHtml(opportunity.link.short_description)
                    "></p>
                </div>
              </modal>

              <modal name="viewPitch" class="modal-preview p-4" :resizable="true" height="auto" width="60%"
                :scrollable="true" :max-width="500" style="z-index: 10">
                <div class="p-4 my-4 text-center">
                  <h4>Pitch {{ opportunity.link.c_name }}</h4>
                  <p v-if="
                    opportunity.link.website && opportunity.link.website != ''
                  ">
                    <a class="text-primary cursor-pointer" target="_blank" :href="getWebsite(opportunity.link.website)">
                      See website
                    </a>
                  </p>

                  <LoadingSpinner v-if="!loadingCompleted" />

                  <TargetDetail :client="opportunity.link.client_id" :targetId="opportunity.link.target_id"
                    :toShowOpportunity="true" @loadingCompleted="targetServiceLoadingCompleted" />
                </div>
              </modal>
            </div>
            <div class="col-md-8 pt-2">
              <div class="d-flex flex-column m-0 p-0" style="height: 100vh">
                <div class="card comments-activity-card">
                  <CommentsActivityTabs :hasEvent="hasEvents" :fromAdminTasks="fromAdminTasks"
                    :permissionFront="permissionFront()" :isOnlyBilling="isOnlyBilling()"
                    @emailSelected="handleEmailSelection" />

                  <div class="tab-content itemsOliver activity" id="pills-tabContent">
                    <CommentsAction :linkId="opportunity.link.id" @createComment="
                      opportunity.timelinePassed.unshift($event)
                      " />
                    <EmailAction v-if="loadProspector" :businessContacts="opportunity.business_contacts"
                      :linkId="opportunity.link.id" :campaignId="opportunity.link.campaign_id"
                      :activateSpark="opportunity.link.activated_spark"
                      @addEmail="opportunity.timelinePassed.unshift($event)" />
                    <ActivityAction :linkId="opportunity.link.id" />

                    <!-- <CopyEvent v-if="opportunity.events.length > 0" -->
                    <CopyEvent v-if="hasEvents" :linkId="opportunity.link.id" :event="opportunity.events[0]" />
                  </div>
                </div>

                <div class="flex-grow-1 overflow-auto m-0 p-2">
                  <TimelineInfo :campaignTokens="opportunity.campaignTokens"
                    :timelineComming="opportunity.timelineComming" :timelinePassed="opportunity.timelinePassed"
                    :timelineRecent="opportunity.timelineRecent" :emails="opportunity.emails"
                    :status="opportunity.status" :id="opportunity.timelinePassed.length"
                    :business="opportunity.business" :user_id="opportunity.link.user_id"
                    :activateSpark="opportunity.link.activated_spark" @phone="setPhone($phone)" />

                  <span class="w-100 text-center mt-3 bg-secondary p-2 text-white"
                    v-if="opportunity.timelinePassed.length == 0">
                    {{ $t("lang.refuse.noactivity") }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </section>
</template>

<script>
import { mapState, mapActions } from "vuex";
import {
  openaiService,
  businessesService,
  calendlyService,
  opportunitiesService,
  businessContactsService,
  notificationService,
} from "@/_services";
import { adminService } from "@/_services";
import Modal from "@/components/Common/Modal.vue";
import NewBusinessContact from "@/components/Contacts/NewBusinessContact.vue";
import LoadingOliver from "@/components/LoadingOliver.vue";
import EmbedCalendar from "@/components/Calendar/EmbedCalendar.vue";
import OportunityTopArea from "@/components/Common/OportunityTopArea.vue";
import RefuseOpportunity from "@/components/Opportunities/RefuseOpportunity.vue";
import CompanyInfoOpportunity from "@/components/Opportunities/CompanyInfoOpportunity.vue";
import ContactEdition from "@/components/Common/ContactEdition.vue";
import ActivityDemoLinksTabs from "@/components/Opportunities/SingleOpportunity/ActivityDemoLinksTabs.vue";
import ActivityInfo from "@/components/Opportunities/SingleOpportunity/ActivityInfo.vue";
import DemoLinksInfo from "@/components/Opportunities/SingleOpportunity/DemoLinksInfo.vue";
import TimelineInfo from "@/components/Opportunities/SingleOpportunity/TimelineInfo.vue";
import Tasks from "@/components/Opportunities/SingleOpportunity/Tasks.vue";
import CommentsActivityTabs from "@/components/Opportunities/SingleOpportunity/CommentsActivityTabs.vue";
import ActivityAction from "@/components/Opportunities/SingleOpportunity/ActivityAction.vue";
import CopyEvent from "@/components/Opportunities/SingleOpportunity/CopyEvent.vue";
import ActivityActionPopup from "@/components/Opportunities/SingleOpportunity/ActivityActionPopup.vue";
import CommentsAction from "@/components/Opportunities/SingleOpportunity/CommentsAction.vue";
import EmailAction from "@/components/Opportunities/SingleOpportunity/EmailAction.vue";
import OpportunityContact from "@/components/Common/OpportunityContact.vue";
import QualificationButtons from "@/components/Opportunities/SingleOpportunity/QualificationButtons.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Tooltip from "@/components/Common/Tooltip.vue";
import ProporsalOrderDetail from "@/views/ProporsalOrderDetail.vue";
import emptyperson from "@/assets/images/emptyperson.png";
import Phone from "@/components/Common/Phone.vue";
import TargetDetail from "@/components/Targets/TargetDetail.vue";
import $ from "jquery";
import Loadingcircle from "@/components/Common/Loadingcircle.vue";

export default {
  data() {
    return {
      contactsFiltered: [],
      refreshButtonAI: 2,
      emailActionKey: 0,
      pendingtasks: [],
      task_id: null,
      showMore: false,
      loadingSpeach: false,
      loadingPhone: false,
      limit: 120,
      isMenuOpen: false,
      openprompt: false,
      callOpenaiprompt: false,
      callOpenaiResult: false,
      selectedBusinessContact: null,
      currentBusinessContact: false,
      currentBusinessContactId: false,
      optionTask: 1,
      cantPendingTask: null,
      buttonTop: 0,
      aiscript: false,
      buttonLeft: 0,
      currentTask: null,
      clientStatus: false,
      contactEdition: false,
      fullView: false,
      myteam: [],
      refuse: false,
      eventid: false,
      questions: false,
      notcall: false,
      tasksKey: 0,
      linkIdToAttach: "",
      loadingCompleted: false,
      isDropdownOpen: false,
      account_id: "",
      eventSaveLoading: false,
      paramloading: {
        width: "38px",
        height: "38px",
        color: "#5054EB",
      },
      loadingTaskTotals: false,
      tasksTotal: null,
      tasksDone: null,
      isEventMeeting: false,
      pushButton: true,
      listPendingTasks: [],
      openAiAnswers: [
        {
          answersIndex: 99,
          prompts: false,
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 0,
          prompts: "callprompt_notinterest",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 1,
          prompts: "callprompt_sendemail",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 2,
          prompts: "callprompt_phonenumber",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 3,
          prompts: "callprompt_inmeeting",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 4,
          prompts: "callprompt_intern",
          result: "",
          promptResult: "",
          loading: false,
        },
        {
          answersIndex: 5,
          prompts: "callprompt_norightperson",
          result: "",
          promptResult: "",
          loading: false,
        },
      ],
      answersIndex: 99,
      preAnswers: [
        "Je comprends, pas de souci ! Juste une question rapide avant de raccrocher : comment est-ce que vous traitez ce sujet en interne ?",
        "Pas de souci, je vais suivre vos instructions et vous faire un mail. En revanche, je veux pas vous envoyer un simple template, et je vais prendre le temps de l’écrire, car je veux que vous le lisiez ce mail. Donc : Qu’est-ce que vous voulez voir dedans ? Je vous mets quoi dans l’objet pour que vous pensiez à moi ?",
        "Bonne question ! En fait, j’utilise un outil qui s’appelle Full Enrich, qui permet de récupérer les numéros directement à partir de LinkedIn. C’est comme ça que j’ai pu vous contacter. Mais je comprends que cela vous embête. Si vous le souhaitez, après notre appel je supprime votre numéro et je demande à Full Enrich de faire pareil",
        "Entendu, est-ce que vous pensez que ca serait une perte de temps de vous rappeler plus tard au sujet de X ?",
        "C’est vraiment intéressant que vous l’ayez internalisé. Je suis curieux, est-ce que cela vous a permis d’atteindre tous les résultats que vous visiez, ou pensez-vous qu’il y aurait encore des marges d’amélioration sur certains points ?",
        "Ah super, merci de me le préciser d'entrée de jeu, ça nous fait gagner du temps à tous les deux. Je pense néanmoins que vous pourriez m’aider. Est-ce que vous pourriez m’indiquer qui gère les sujets X en interne ?",
      ],
      temperatureBgColors: [
        {
          id: 1,
          prompt: "callprompt_urgent",
          label: "Urgent",
          bgColor: "#008000",
          textColor: "#FFFFFF",
          description:
            "The prospect appears to be looking to schedule a meeting",
        },
        {
          id: 2,
          prompt: "callprompt_positive",
          label: "Positive",
          bgColor: "#008000",
          textColor: "#FFFFFF",
          description: "The prospect seems open to a meeting",
        },
        {
          id: 3,
          prompt: "callprompt_introduction",
          label: "Introduction",
          bgColor: "#0000FF",
          textColor: "#FFFFFF",
          description: "We received a manual reply from the prospect",
        },
        {
          id: 4,
          label: "Wrong Contact",
          bgColor: "#0000FF",
          textColor: "#FFFFFF",
          description: "We received a manual reply from the prospect",
        },
        {
          id: 5,
          label: "Negative",
          bgColor: "#0000FF",
          textColor: "#FFFFFF",
          description: "We received a manual reply from the prospect",
        },
        {
          id: 6,
          prompt: "callprompt_inspection",
          label: "Calendar Inspection",
          bgColor: "#00FFFF",
          textColor: "#000000",
          description: "The prospect has been on the customer's agenda",
        },
        {
          id: 7,
          prompt: "callprompt_absent",
          label: "Reschedule",
          bgColor: "#FFFF00",
          textColor: "#000000",
          description: "Rescheduling a meeting",
        },
        {
          id: 8,
          prompt: "callprompt_cold",
          label: "Cold",
          bgColor: "#C0C0C0",
          textColor: "#FFFFFF",
          description: "No interaction has yet been detected.",
        },
        {
          id: 9,
          prompt: "callprompt_otheranswer",
          label: "Other Answer",
          bgColor: "#FF9966",
          textColor: "#000000",
          description: "We received a manual reply with other answer.",
        },
      ],
    };
  },

  components: {
    EmbedCalendar,
    NewBusinessContact,
    OportunityTopArea,
    ContactEdition,
    LoadingSpinner,
    OpportunityContact,
    ActivityDemoLinksTabs,
    ActivityInfo,
    DemoLinksInfo,
    TimelineInfo,
    LoadingOliver,
    CommentsActivityTabs,
    ActivityAction,
    CopyEvent,
    CommentsAction,
    QualificationButtons,
    EmailAction,
    RefuseOpportunity,
    Modal,
    Tasks,
    Tooltip,
    CompanyInfoOpportunity,
    ProporsalOrderDetail,
    ActivityActionPopup,
    Loadingcircle,
    TargetDetail,
    Phone,
  },

  props: {
    currentTaskFound: Object,
    emails: Object,
    opportunity_id: Number,
    fromAdminTasks: {
      type: Boolean,
      default: false,
    },
    linksFound: {
      type: Array,
      default: () => [],
    },
  },

  computed: {
    ...mapState({
      isMenuCollapse: (state) => state.sidebar.isNavOpen,
      loading: (state) => state.opportunities.loadingOpportunity,
      opportunity: (state) => state.opportunities.selected.data,
      opportunities: (state) => state.opportunities.all.data,
      currentUser: (state) => state.authentication.user,
      loadEvent: (state) => state.opportunities.loadEvent,
      prospector: (state) => state.opportunities.prospector,
      loadProspector: (state) => state.opportunities.loadProspector,
    }),

    hasEvents() {
      return (
        this.opportunity &&
        this.opportunity.events &&
        this.opportunity.events.filter((el) => el.event_id == 3).length > 0
      );
    },

    checkLoading() {
      return this.openAiAnswers.some(
        (item) => item.loading && item.answersIndex == this.answersIndex
      );
    },

    hasPhones() {
      return (
        this.selectedBusinessContact &&
        this.selectedBusinessContact.event_phone &&
        this.selectedBusinessContact.event_phone.length > 0
      );
    },
    phoneList() {
      if (!this.selectedBusinessContact.event_phone) return [];
      return this.selectedBusinessContact.event_phone.split(",");
    },

    user() {
      return this.$store.state.authentication.user;
    },
    clientStatusIsVisible() {
      const clientStatusId = this.opportunity.link.client_status_id;
      const statuses = ["4", "5", "7", "8"];
      return statuses.includes(clientStatusId);
    },
    clientStatusText() {
      const clientStatusId = this.opportunity.link.client_status_id;
      const inactive = ["5", "7", "8"];

      if (!inactive.includes(clientStatusId)) {
        this.clientStatus = true;
        return this.$t("lang.label.active");
      } else {
        this.clientStatus = false;
        return this.$t("lang.label.inactive");
      }
    },
    getCalendarLink() {
      return (
        this.opportunity.campaignTokens.my_calendar_link.value +
        "/" +
        this.convertBase64("linkid:" + this.opportunity.link.id)
      );
    },
    isBdrUser() {
      const user = this.$store.state.authentication.user;
      return user.team_role_id == 2 && user.role_id == 2;
    },
    getWebsite() {
      return (website) => {
        if (website.includes("http")) {
          return website;
        } else {
          return "https://" + website;
        }
      };
    },
    isViewAdminTask() {
      const currentNamdRoute = this.$route.name;
      return currentNamdRoute == "admin-tasks" ? true : false;
    },

    getDescription() {
      return (text) => {
        const itemFound = this.temperatureBgColors.find(
          (e) => e.id == this.opportunity.link.link_status_temperature_id
        );

        if (itemFound) {
          return itemFound.description;
        }

        return text;
      };
    },

    getTemperatureName() {
      return (text) => {
        const itemFound = this.temperatureBgColors.find(
          (e) => e.id == this.opportunity.link.link_status_temperature_id
        );

        if (itemFound) {
          return itemFound.label;
        }

        return text;
      };
    },

    getTemperatureBgColors() {
      return (item) => {
        const colorFound = this.temperatureBgColors.find(
          (e) => e.id == this.opportunity.link.link_status_temperature_id
        );

        if (colorFound) {
          return item == "bg" ? colorFound.bgColor : colorFound.textColor;
        }

        if (item == "bg") {
          return "#0000FF";
        } else {
          return "#FFFFFF";
        }
      };
    },

    existAvatarEnterprice() {
      if(this.opportunity.link.userBilling){
        var avatar = this.opportunity.link.userBilling.avatar;
        return avatar ? avatar : emptyperson;
      }else{
        return emptyperson;
      }
    },

    truncatedText() {
      return this.opportunity.link.short_description != null &&
        this.opportunity.link.short_description.length > this.limit
        ? this.opportunity.link.short_description.substring(0, this.limit) +
        "..."
        : this.opportunity.link.short_description;
    },
  },
  beforeDestroy() {
    clearInterval(this.intervalId);
  },

  created() {
    let opid;
    document.title = this.$t("lang.search.loading") + "...";
    opid = this.opportunity_id;
    //await this.getLeadTasks();

    // if(this.fromAdminTasks){
    //   const pending = this.pendingtasks.find(task => task.notification_status_id === "1");
    //   this.task_id = pending ? pending.id : null;
    // }

    this.fullView = false;
    this.getOpportunityById({ id: opid, notification_id: this.task_id });
    this.disabledEsc();

    if (this.fromAdminTasks) {
      setTimeout(() => {
        this.getNextTaskTotal();
      }, 8000);

      this.intervalId = setInterval(() => {
        this.$router.push({ name: "allbdr", params: { item: 5 } });
      }, 1800000); //  20 minutos
    }
  },

  watch: {
    loading(newValue) {
      if (!newValue) {
        const opportunity = this.$store.state.opportunities.selected.data;
        if (opportunity) {
          if (opportunity.events.length > 0) {
            opportunity.events.forEach((element) => {
              if (element.event_id == 3) {
                this.isEventMeeting = true;
              }
            });
          }
          if (opportunity.prompts && Object.keys(opportunity.prompts).length > 0) {
            this.openAiAnswers.forEach((el) => {
              if (el.prompts === false && opportunity.prompts.hasOwnProperty("0")) {
                el.result = opportunity.prompts["0"];
                //el.promptResult = opportunity.prompts["0"];
                el.loading = false;
              } else if (el.prompts && opportunity.prompts.hasOwnProperty(el.prompts)) {
                el.result = opportunity.prompts[el.prompts];
                //el.promptResult = opportunity.prompts[el.prompts];
                el.loading = false;
              } else {
                el.result = "";
                el.promptResult = "";
                el.loading = false;
              }
            });
          }
        }
      }
    },
    //    el modal ai script inicia con un prospector seleccionado inicialmente evita que este nulo
    "opportunity.business_contacts"(newVal) {
      if (newVal.length > 0 && !this.selectedBusinessContact) {
        this.contactsFiltered = this.getContactsFiltered()
        this.selectedBusinessContact = this.contactsFiltered[0];
      }
    },
  },

  mounted() { },

  methods: {
    ...mapActions("opportunities", {
      getAll: "getAll",
      getOpportunityById: "getOpportunityById",
      reloadOpportunity: "reloadOpportunity",
      getPriorityOpportunity: "getPriority",
      resetPriorityOpportunity: "resetPriority",
      startLoading: "startLoading",
      finishLoading: "finishLoading",
      setOpportunitySelected: "setOpportunitySelected",
      changeOpportunityStatus: "changeOpportunityStatus",
      setTasks: "setTasks",
    }),

    ...mapActions("headertopbar", {
      setCurrentRoute: "setRoute",
      setCurrentRouteChild: "setRouteChild",
    }),

    getContactsFiltered(){
      if (this.refreshButtonAI > 1) {
        if (
          this.currentTask != null &&
          this.currentTask.business_contact_id != null
        ) {
          const contactFiltered = this.opportunity.business_contacts.filter(
            (el) => el.id == this.currentTask.business_contact_id
          );

          if (contactFiltered.length > 0) {
            this.selectedBusinessContact = contactFiltered[0]
            return contactFiltered;
          } else {
            this.selectedBusinessContact = this.opportunity.business_contacts[0]
            return this.opportunity.business_contacts;
          }
        } else {
          this.selectedBusinessContact = this.opportunity.business_contacts[0]
          return this.opportunity.business_contacts;
        }
      } else {
        this.selectedBusinessContact = this.opportunity.business_contacts[0]
        return this.opportunity.business_contacts;
      }
    },

    handleEmailSelection() {
      this.emailActionKey++;
    },

    toggleExpand() {
      this.showMore = !this.showMore;
    },

    call(phoneNumber) {
      if (phoneNumber) {
        this.callToRingOver(phoneNumber);
      } else if (this.selectedBusinessContact.phone) {
        this.callToRingOver(this.selectedBusinessContact.phone);
      }
    },
    async findPhoneNumber(contact) {
      this.loadingPhone = true;
      let datas = {
        enrich_fields: ["contact.phones"],
      };

      if (
        contact.email &&
        contact.email.substring(contact.email.indexOf("@"))
      ) {
        datas.domain =
          "www." + contact.email.substring(contact.email.indexOf("@") + 1);
      }

      if (contact.name) {
        const parts = contact.name.split(" ");
        const firstName = parts[0];
        const lastName = parts.slice(1).join(" ");

        datas.firstname = firstName;
        datas.lastname = lastName;
      }

      if (contact.linkedinurl) {
        datas.linkedinurl = contact.linkedinurl;
      }

      const dataToFindPhone = {
        name: "get phone to oliversale on client",
        business_contacts_id: contact.id,
        datas: [
          {
            ...datas,
          },
        ],
      };

      try {
        const result = await businessContactsService.requestPhoneTofullenrich(
          dataToFindPhone
        );

        // Llamamos a la función que intenta obtener el teléfono con reintentos
        const phoneData = await this.retryGetPhone(contact.id);

        if (phoneData === "empty") {
          let contact_updated;
          this.loadingPhone = false;
          contact_updated = new Date().toISOString();
          contact.source_phone = "FullEnrich";
        } else {
          this.updateBusinessContacts(phoneData);
        }
      } catch (error) {
        console.error("Error al obtener teléfono:", error);
      }
      this.loadingPhone = false;
    },

    async retryGetPhone(contactId, retries = 4, delay = 10000) {
      for (let i = 0; i < retries; i++) {
        const result = await businessContactsService.getcheckPhone(contactId);

        if (result.length > 0) {
          const item = result[0];
          if (item.phone && item.phone != null) {
            return result;
          }
        }

        if (i < retries - 1) {
          await this.delay(delay);
        } else {
          return "empty";
        }
      }
      throw new Error(`No se encontró teléfono para el contacto ${contactId}`);
    },

    updateBusinessContacts(phoneData) {
      this.opportunity.business_contacts.forEach((el) => {
        const phone = phoneData.find(
          (item) => item.business_contact_id === el.id
        );
        if (phone && phone.phone) {
          el.phone = phone.phone;
          el.phone_updated = new Date().toISOString();
          el.source_phone = "FullEnrich";
          el.loadingPhone = false;
        }
      });
    },
    delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    },
    callToRingOver(ring_to) {
      if (this.opportunity_id) {
        //console.log("RING TO: " + ring_to);
        adminService
          .callRingOver(
            ring_to,
            this.opportunity_id,
            this.selectedBusinessContact.name
          )
          .then((res) => {
            if (res.error) {
              this.$swal.fire("", res.error, "error");
            }
          });
      }
    },
    openCalendar() { },

    refresh() {
      this.getOpportunityById({ id: this.opportunity_id });
      this.closeModal("newcontact");
    },

    openOpportunity(opportunityId) {
      let url = "/opportunities/" + opportunityId;
      window.open(url, "_blank");
    },
    getLanguage(language_id) {
      if (language_id == 4) {
        return "italian";
      }
      if (language_id == 2) {
        return "english";
      }
      if (language_id == 3) {
        return "spanish";
      }
      if (language_id == 5) {
        return "portugues";
      }
    },
    getPromptType() {
      const itemFound = this.temperatureBgColors.find(
        (e) => e.id == this.opportunity.link.link_status_temperature_id
      );

      if (itemFound) {
        return itemFound.prompt;
      }

      return false;
    },
    getOpenAiResult() {
      const foundItem = this.openAiAnswers.find(
        (item) => item.answersIndex == this.answersIndex
      );
      return foundItem ? foundItem.result : null; // Devuelve 'result' si existe, de lo contrario 'null'
    },

    getOpenAiPrompt() {
      const foundItem = this.openAiAnswers.find(
        (item) => item.answersIndex == this.answersIndex
      );
      return foundItem ? foundItem.promptResult : null; // Devuelve 'result' si existe, de lo contrario 'null'
    },

    getSpeach(prompt) {
      this.currentBusinessContact = this.selectedBusinessContact;

      this.loadingSpeach = true;
      this.pushButton = true;

      this.openAiAnswers.forEach((item) => {
        item.loading = true;
        if (!item.prompts) {
          item.prompts = this.getPromptType();
        }

        let params = {
          callprompt: item.prompts,
          business_contact_id: this.currentBusinessContact.id,
          link_id: this.opportunity_id,
          target_id: this.opportunity.link.target_id,
          prospectors_name: this.prospector.label_from,
        };
        console.log(item)
        if(item.result ==""){
          openaiService.getCallPrompt(params).then((result) => {
          if (result.data.length == 0) {
            this.callOpenaiResult = result.message;
            item.result = "EMPTY";
          } else {
            item.result = result.data[0].replaceAll("<br>", "\n");
            item.promptResult = result.prompt;
          }

          item.loading = false;

          this.loadingSpeach = false;
        });
        }else{
           item.loading = false;
            this.loadingSpeach = false;
        }
          
      });
    },

    getNextTaskTotal() {
      this.loadingTaskTotals = true;
      opportunitiesService.getNextTask(1).then(({ result, status }) => {
        document.title = "Leand room";

        if (result && status == "200") {
          this.tasksTotal =
            parseInt(result.total.total) + parseInt(result.totalDone.total);
          this.tasksDone = result.totalDone.total;
          this.loadingTaskTotals = false;
        }
      });
    },

    // getLeadTasks(){
    //   const currentLinkId = this.opportunity_id;
    //   return notificationService.getTasks(currentLinkId).then((result) => {
    //     this.pendingtasks = result;
    //   });
    // },

    isOnyBilling() {
      return;
    },

    closeFormEvent(eventSaved = false) {
      //this.optionTask = 1;
      if (eventSaved) {
        this.eventSaveLoading = true;
        //const pendingTask = this.cantPendingTask - 1;
        const pendingTask =
          this.cantPendingTask > 0 ? this.cantPendingTask - 1 : 0;

        notificationService
          .closeTask(
            this.currentTask.id,
            pendingTask,
            this.currentTask.ref_id,
            this.optionTask
          )
          .then((res) => {
            this.eventSaveLoading = false;
            $("#dropdownMenuButton").dropdown("hide");

            //Si existe mas de una tarea pendiente para esta oportunidad.
            //Cierro todas esas tareas.
            if (this.listPendingTasks.length > 0) {
              let pendingTaskTemp = pendingTask;

              this.listPendingTasks.forEach((task) => {
                const currentTaskId = task.id;
                const opportunityId = task.ref_id;
                pendingTaskTemp = pendingTaskTemp > 0 ? pendingTaskTemp - 1 : 0;

                this.closeOtherTaks(
                  currentTaskId,
                  pendingTaskTemp,
                  opportunityId,
                  this.optionTask
                );
              });
            }
            this.nextTask();
          });
      } else {
        $("#dropdownMenuButton").dropdown("hide");
      }
    },

    hasValidEvent() {
      this.opportunity.events.forEach((event) => {
        if (event.event_id == 3) {
          this.events++;
        }
      });
      return this.events > 0;
    },

    closeOtherTaks(currentTaskId, pending, opportunityId, task_output) {
      notificationService
        .closeTask(currentTaskId, pending, opportunityId, task_output)
        .then((res) => {
        });
    },

    // checkOpportunityToTask(opportunityId){
    //     //const opportunityId = this.currentTask.ref_id;

    //     opportunitiesService.checkOpportunityToTask(opportunityId)
    //       .then( res => {
    //         const { check } = res;
    //         if( check === 'ok'){
    //           // Procesa la tarea
    //           console.log('check...', check)
    //           return true;
    //         } else {
    //           //Muestro mensaje de error
    //           console.log('check...', check)
    //           return false;
    //         }
    //       })
    // },

    async checkOpportunityToTask(opportunityId) {
      try {
        const res = await opportunitiesService.checkOpportunityToTask(
          opportunityId
        );
        const { result } = res;
        return result == "ok" ? true : false;
      } catch (error) {
        console.log(error);
        return false;
      }
    },

    async registerTask(value) {
      this.refreshButtonAI++
      this.contactsFiltered = this.getContactsFiltered()      
      if (value === 1) {
        // Option Meeting Booked
        this.optionTask = 1;
        this.eventSaveLoading = true;
        const pendingTask =
          this.cantPendingTask > 0 ? this.cantPendingTask - 1 : 0;

        //Reviso si esta oportunidad todavia puede ser procesada por el BDR o vencio el tiempo
        //El tiempo debe ser menos de 10 minutos desde que el bdr visualizo en su pantalla
        //la oportunidad para trabajar con las tareas
        //Caso contrario muestro mensaje indicando que esta oportunidad esta siendo procesada
        //por otro BDR si es asi el caso.

        const opportunityId = this.currentTask.ref_id;
        const hasPermissionToThisOpportunity =
          await this.checkOpportunityToTask(opportunityId);

        if (hasPermissionToThisOpportunity) {
          //console.log('yes.... registerTask 1');
          notificationService
            .closeTask(
              this.currentTask.id,
              pendingTask,
              this.currentTask.ref_id,
              value
            )
            .then((res) => {
              //console.log(res);
              this.eventSaveLoading = false;
              $("#dropdownMenuButton").dropdown("hide");

              //Si existe mas de una tarea pendiente para esta oportunidad.
              //Cierro todas esas tareas.
              if (this.listPendingTasks.length > 0) {
                let pendingTaskTemp = pendingTask;

                this.listPendingTasks.forEach((task) => {
                  const currentTaskId = task.id;
                  const opportunityId = task.ref_id;
                  pendingTaskTemp =
                    pendingTaskTemp > 0 ? pendingTaskTemp - 1 : 0;

                  this.closeOtherTaks(
                    currentTaskId,
                    pendingTaskTemp,
                    opportunityId,
                    value
                  );
                });
              }

              this.nextTask();
            });
        } else {
          $("#dropdownMenuButton").dropdown("hide");
          this.eventSaveLoading = false;
          this.$emit("getNextTask");
          //console.log("not pass...in registerTask");
          this.$swal({
            type: "error",
            title: this.$t("lang.label.error"),
            text: this.$t("lang.label.error_task"),
            showConfirmButton: true,
            confirmButtonText: this.$t("lang.button.ok"),
            allowOutsideClick: false,
          }).then(() => {
            //this.$emit('closeFormEvent', true);
          });
        }
      }

      if (value === 2) {
        // Option Call back
        this.optionTask = 2;
      }

      if (value === 3) {
        // Option no answer
        this.optionTask = 3;
      }

      if (value === 4) {
        // Option Phone
        this.optionTask = 4;
      }

      if (value === 6) {
        // Option ->  Neutral
        this.optionTask = 6;
      }

      if (value === 5) {
        // Option -> No interes...
        this.processOption(5)
      }     

      if (value === 7) {
        // Option -> Out of scope - contact
        this.processOption(7)
      }

      if (value === 8) {
        // Option -> Out of scope - company
        this.processOption(8)
      }

      if (value === 9) {
        // Option -> Wrong number
        this.processOption(9)
      }
    },

    async processOption(value){

        this.optionTask = value;
        this.eventSaveLoading = true;
        const pendingTask =
          this.cantPendingTask > 0 ? this.cantPendingTask - 1 : 0;

        //Reviso si esta oportunidad todavia puede ser procesada por el BDR o vencio el tiempo
        //El tiempo debe ser menos de 10 minutos desde que el bdr visualizo en su pantalla
        //la oportunidad para trabajar con las tareas
        //Caso contrario muestro mensaje indicando que esta oportunidad esta siendo procesada
        //por otro BDR si es asi el caso.

        const opportunityId = this.currentTask.ref_id;
        const hasPermissionToThisOpportunity =
          await this.checkOpportunityToTask(opportunityId);

        if (hasPermissionToThisOpportunity) {
          //console.log('yes.... registerTask 5');
          notificationService
            .closeTask(
              this.currentTask.id,
              pendingTask,
              this.currentTask.ref_id,
              value
            )
            .then((res) => {
              //console.log(res);
              this.eventSaveLoading = false;
              $("#dropdownMenuButton").dropdown("hide");

              //Si existe mas de una tarea pendiente para esta oportunidad.
              //Cierro todas esas tareas.
              if (this.listPendingTasks.length > 0) {
                let pendingTaskTemp = pendingTask;

                this.listPendingTasks.forEach((task) => {
                  const currentTaskId = task.id;
                  const opportunityId = task.ref_id;
                  pendingTaskTemp =
                    pendingTaskTemp > 0 ? pendingTaskTemp - 1 : 0;

                  this.closeOtherTaks(
                    currentTaskId,
                    pendingTaskTemp,
                    opportunityId,
                    value
                  );
                });
              }
              this.nextTask();
            });
        } else {
          $("#dropdownMenuButton").dropdown("hide");
          this.eventSaveLoading = false;
          this.$emit("getNextTask");
          //console.log("not pass...in registerTask");
          this.$swal({
            type: "error",
            title: this.$t("lang.label.error"),
            text: this.$t("lang.label.error_task"),
            showConfirmButton: true,
            confirmButtonText: this.$t("lang.button.ok"),
            allowOutsideClick: false,
          }).then(() => {
            //console.log(');
          });
        }
    },

    isOnlyBilling() {
      //this.currentUser
      return (
        this.currentUser &&
        this.currentUser.role_id == 4 &&
        !this.currentUser.sales_representative_id
      );
    },

    // isBillingSale(){
    //   this.currentUser
    //   return this.currentUser && (this.currentUser.role_id == 4 && this.currentUser.sales_representative_id)
    // },

    getMoreTasks() {
      this.$emit("getNextTask");
    },
    nextTask() {
      this.$emit("selectNextTask");
    },

    taskSelected(task) {
      this.currentTask = task.currentTask;
      if (!this.currentTask) {
        this.selectedBusinessContact = this.opportunity.business_contacts[0]; // newVal[0];
      } else {
        const contact = this.opportunity.business_contacts.find(
          (el) => el.id == this.currentTask.business_contact_id
        );
        if (contact) {
          this.selectedBusinessContact = contact ? { ...contact } : null;
        } else {
          this.selectedBusinessContact = this.opportunity.business_contacts[0]; // newVal[0];
        }
      }

      //this.getSpeach(false);
      this.listPendingTasks = task.listPendingTasks;
      if (!this.currentTask) {
        this.$emit("selectNextTask");
      }
    },

    attachEventToThisOpportunity() {
      opportunitiesService
        .attachEventToThisOpportunity(this.linkIdToAttach, this.opportunity_id)
        .then((result) => {
          this.linkIdToAttach = "";
          if (result == "OK") {
            this.reloadOpportunity({
              headerTab: "NOTHING",
              link_id: this.opportunity_id,
            });
          }
        });
    },
    targetServiceLoadingCompleted() {
      this.loadingCompleted = true;
    },
    getlLink() {
      let sales_id = btoa(id);
      return "https://" + domain + "/calendar/" + sales_id;
      // // Obtener la ubicación actual del navegador
      // const location = window.location;

      // const baseUrl = `${location.protocol}//${location.host}`;

      // return `${baseUrl}/client-service-proposal/${this.selectedClientId}`;
    },
    copyCalendarLink(calendar_link) {
      if (this.copyToClipboard(calendar_link)) {
        this.$swal({
          type: "success",
          title: this.$t("lang.label.great"),
          text: this.$t("lang.general.copiedtoclipboard"),
          showConfirmButton: false,
          timer: 1500,
        });
      }
    },
    copyToClipboard(text) {
      console.log("SI" + text);
      if (window.clipboardData && window.clipboardData.setData) {
        // Internet Explorer-specific code path to prevent textarea being shown while dialog is visible.
        return window.clipboardData.setData("Text", text);
      } else if (
        document.queryCommandSupported &&
        document.queryCommandSupported("copy")
      ) {
        var textarea = document.createElement("textarea");
        textarea.textContent = text;
        textarea.style.position = "fixed"; // Prevent scrolling to bottom of page in Microsoft Edge.
        document.body.appendChild(textarea);
        textarea.select();
        try {
          return document.execCommand("copy"); // Security exception may be thrown by some browsers.
        } catch (ex) {
          console.warn("Copy to clipboard failed.", ex);
          return prompt("Copy to clipboard: Ctrl+C, Enter", text);
        } finally {
          document.body.removeChild(textarea);
        }
      }
    },
    validateCall() {
      return this.notcall;
    },
    salesCalendarActivated() {
      return true;
      return this.opportunity.salesCalendarActivated == 1;
    },
    hasPermissions(perm) {
      return this.$store.getters["authentication/hasPermissions"](perm);
    },
    openModal(name, simple = false) {
      if (
        this.opportunity !== undefined &&
        this.opportunity.timelinePassed !== undefined
      ) {
        if (!this.questions) {
          this.opportunity.timelinePassed.forEach((item, key) => {
            if (item.event_id == 3 && !this.eventid) {
              this.eventid = item.comment;
              calendlyService.getEvent(item.comment).then((result) => {
                this.questions = result.invitees[0];
              });
            }
          });
        }
        this.$modal.show(name);
      }

      if (simple) {
        this.$modal.show(name);
        this.loadingCompleted = false;
      }

      if (name == "aiscript") {
        this.refreshButtonAI++;
        this.contactsFiltered = this.getContactsFiltered()
      }
    },
    closeModal(name) {
      this.$modal.hide(name);
    },
    permissionFront() {
      return (
        this.currentUser.team_role_id == undefined ||
        this.currentUser.team_role_id != 3
      );
    },
    adminTeam() {
      return (
        this.currentUser.team_role_id != undefined &&
        this.currentUser.team_role_id == 2
      );
    },
    onlySales() {
      return (
        this.currentUser.team_role_id !== undefined &&
        this.currentUser.role_id == 3
      );
    },
    reloadOp() {
      this.reloadOpportunity({
        headerTab: "NOTHING",
        link_id: this.opportunity_id,
      });
    },
    reloadTasks() {
      this.tasksKey++;
    },
    setUserBDR() {
      const user = {
        user_id: this.user.id,
        name: this.user.name + " " + this.user.lastname,
        avatar: this.user.avatar,
      };

      opportunitiesService.setUserBDR(this.opportunity_id).then((response) => {
        if (response > 0) {
          this.setOpportunitySelected(user);
          this.tasksKey++;
        } else {
          this.$swal({
            type: "error",
            html: this.$t("lang.general.error"),
            showCancelButton: false,
          });
        }
      });
    },
    absentContact() {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.ok"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          this.startLoading();
          opportunitiesService
            .changeStatus(8, this.opportunity.link.id, 35)
            .then((opportunity) => {
              this.opportunity.link.link_status_id = 8;
              this.opportunity.link.link_status_reason_id = 35;
              this.finishLoading();
              this.$forceUpdate();
            });
        }
        this.closeModal("absent");
      });
    },
    closeRefuse() {
      this.refuse = false;
    },
    openRefuse() {
      this.refuse = true;
    },
    refused() {
      this.opportunity.link.link_status_id = 8;
      this.opportunity.link.link_status_reason_id = 34;
      this.closeRefuse();
    },

    checkTasksandRemember(id) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: "",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.label.yesdonotcontactthem"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          opportunitiesService
            .setTaskandRemembers(id)
            .then((response) => {
              if (response === "ok") {
                this.$swal({
                  type: "success",
                  title: this.$t("lang.label.great"),
                  text: this.$t("lang.label.datasavedsuccessfully"),
                  showConfirmButton: false,
                  timer: 4000,
                });
              } else {
                this.$swal({
                  type: "error",
                  title: this.$t("lang.general.error"),
                  showConfirmButton: false,
                  timer: 4000,
                });
              }
            })
            .catch((error) => {
              this.$swal({
                type: "error",
                title: this.$t("lang.general.error"),
                showConfirmButton: false,
                timer: 4000,
              });
            });
        }
      });
    },

    disabledEsc() {
      document.addEventListener("keydown", function (e) {
        if (
          (e.key == "Escape" || e.key == "Esc" || e.keyCode == 27) &&
          e.target.nodeName == "BODY"
        ) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      });
      document.onkeydown = function (e) {
        if (e.keyCode === 27) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      };
    },

    doNotContactBusiness(qualificationOptions) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.label.donotcontactthisbusiness"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.label.yesdonotcontactthem"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => { });
    },

    deleteBusiness(qualificationOptions) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.label.youaregoingtoclaimthisopportunity"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.label.yesclaimthisopportunity"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          this.startLoading();
          opportunitiesService
            .changeStatus(11, qualificationOptions.linkId)
            .then((opportunity) => {
              this.getAll({
                currentPage: "1",
                cantPerPage: "10",
                searchFilter: "",
              });
              this.$forceUpdate();
            });
        }
      });
    },

    valide() {
      this.$swal({
        type: "success",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.label.setasvalidopportunity"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          let linkStatusReasonId =
            (this.adminTeam() || this.permissionFront()) &&
              this.opportunity.link.link_status_reason_id == 35
              ? 38
              : null;
          //this.startLoading();
          opportunitiesService
            .changeStatus(8, this.opportunity_id, linkStatusReasonId)
            .then((opportunity) => {
              // this.finishLoading();
              this.reloadOpportunity({
                headerTab: "NOTHING",
                link_id: this.opportunity_id,
              });
            });
        }
      });
    },

    positiveBusiness(qualificationOptions) {
      this.$swal({
        type: "success",
        title: this.$t("lang.label.areyousure"),
        text: this.$t("lang.label.companytakecontrol"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          //this.startLoading();
          this.changeOpportunityStatus({
            link_id: qualificationOptions.linkId,
            link_status_name: "Positive",
          });
          opportunitiesService
            .changeStatus(
              8,
              qualificationOptions.linkId,
              qualificationOptions.statusReason
            )
            .then((opportunity) => {
              // this.finishLoading();
              this.reloadOpportunity({
                headerTab: "NOTHING",
                link_id: this.opportunity_id,
              });
            });
        }
      });
    },

    negativeBusiness(qualificationOptions) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.letolivertakecontrol"),
        text: this.$t("lang.label.olivertakecontrol"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.dismiss != "cancel") {
          opportunitiesService
            .changeStatus(
              5,
              qualificationOptions.linkId,
              qualificationOptions.statusReason,
              qualificationOptions.nextCampaignId,
              qualificationOptions.campaignDate
            )
            .then((opportunity) => {
              this.getAll({
                currentPage: "1",
                cantPerPage: "10",
                searchFilter: "",
              });
              this.$forceUpdate();
            });
        }
      });
    },
    unlockContacts(qualificationOptions) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.unlockcontactsfor"),
        text: this.$t("lang.label.byunlockingcontacts"),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.dismiss != "cancel") {
          opportunitiesService
            .unlockContactsOpportunity(qualificationOptions.linkId)
            .then((opportunity) => {
              this.$forceUpdate();
            });
        }
      });
    },
    pendingTasks(cant) {
      this.cantPendingTask = cant;

      this.setTasks({ link_id: this.opportunity_id, tasks: cant });
      return true;
      this.opportunities.list.forEach((opp, key) => {
        if (opp.link_id == this.opportunity_id) {
          this.opportunities.list[key].tasks = cant;
          return true;
        }
      });
    },
    changeBusinessContactStatusByLinkId(options) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t(
          "lang.label.thiscontactwillbeunsubscribedfromthiscampaignand"
        ),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.dismiss != "cancel") {
          businessContactsService
            .changeStatusByLinkId(options.businessContactId, options.linkId, 7)
            .then((opportunity) => {
              this.reloadOpportunity({
                headerTab: "NOTHING",
                link_id: this.opportunity_id,
              });
            });
        }
      });
    },
    unsuscribeBusiness(options) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t(
          "lang.label.allcontactspresentinthisopportunitywillbeunsubscribedfromthiscampaign"
        ),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          //connect to service
          this.startLoading();
          opportunitiesService
            .changeStatus(13, options.linkId)
            .then((opportunity) => {
              this.getAll({
                currentPage: "1",
                cantPerPage: "10",
                searchFilter: "",
              });
              this.$forceUpdate();
            });
        }
      });
    },

    unsubscribeContact(options) {
      this.$swal({
        type: "warning",
        title: this.$t("lang.label.areyousure"),
        text: this.$t(
          "lang.label.thiscontactwillbeunsubscribedfromthiscampaign"
        ),
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33a2c",
        confirmButtonText: this.$t("lang.button.yes"),
        cancelButtonText: this.$t("lang.button.cancel"),
      }).then((result) => {
        if (result.value) {
          //connect to service
          businessContactsService
            .changeStatusContactUnsubscribe(
              options.businessContactId,
              options.linkId
            )
            .then((opportunity) => {
              this.reloadOpportunity({
                headerTab: "NOTHING",
                link_id: this.opportunity_id,
              });
            });
        }
      });
    },

    lateQualifiedOpportunity(qualificationOptions) {
      this.startLoading();
      opportunitiesService
        .changeStatus(
          7,
          qualificationOptions.linkId,
          qualificationOptions.statusReason,
          qualificationOptions.nextCampaignId,
          qualificationOptions.campaignDate
        )
        .then((opportunity) => {
          this.getAll({
            currentPage: "1",
            cantPerPage: "10",
            searchFilter: "",
          });
          this.reloadOpportunity({
            headerTab: "NOTHING",
            link_id: this.opportunity_id,
          });
        });
    },

    busyOpportunity(qualificationOptions) {
      this.startLoading();
      opportunitiesService
        .changeStatus(
          6,
          qualificationOptions.linkId,
          qualificationOptions.statusReason,
          qualificationOptions.nextCampaignId,
          qualificationOptions.campaignDate
        )
        .then((opportunity) => {
          this.resetPriorityOpportunity();
          this.getPriorityOpportunity();
          this.reloadOpportunity({
            headerTab: "NOTHING",
            link_id: this.opportunity_id,
          });
        });
    },

    convertedOpportunity(qualificationOptions) {
      this.startLoading();
      opportunitiesService
        .changeStatus(
          9,
          qualificationOptions.linkId,
          qualificationOptions.nextCampaignId,
          qualificationOptions.campaignDate
        )
        .then((opportunity) => {
          this.getAll({
            currentPage: "1",
            cantPerPage: "10",
            searchFilter: "",
          });
          this.reloadOpportunity({
            headerTab: "NOTHING",
            link_id: this.opportunity_id,
          });
        });
    },

    lostOpportunity(qualificationOptions) {
      this.startLoading();
      opportunitiesService
        .changeStatus(
          12,
          qualificationOptions.linkId,
          qualificationOptions.statusReason,
          qualificationOptions.nextCampaignId,
          qualificationOptions.campaignDate
        )
        .then((opportunity) => {
          this.getAll({
            currentPage: "1",
            cantPerPage: "10",
            searchFilter: "",
          });
          this.reloadOpportunity({
            headerTab: "NOTHING",
            link_id: this.opportunity_id,
          });
        });
    },
    getLinkId() {
      let linkid = "linkid:";
      return btoa(linkid + this.opportunity.link.id);
    },

    convertBase64(txt) {
      return btoa(txt);
    },

changeBusiness() {
  this.openAiAnswers.forEach((el) => {
    el.result = "";
    el.promptResult = "";
    el.loading = false;
  });

  this.getSpeach(false);
},
    checkCalendly() {
      if (
        this.opportunity.campaignTokens.my_calendar_link.value.includes(
          "calendly"
        )
      ) {
        // contiene "calendly"
        console.log("Es un enlace de Calendly");
        return true;
      } else {
        return false;
      }
    },
    convertTextToHtml(text) {
      let completeListText = "";

      if (text && text.length > 0) {
        const textWithLineBreaks = text.replace(/\n/g, "<br>");
        const textWithListItems = textWithLineBreaks.replace(/ - /g, "<li>");
        completeListText = `<ul>${textWithListItems}</ul>`;
      }

      return completeListText;
    },
  },
};
</script>

<style scoped>
.headerModalImg {
  width: 70px;
  height: 70px;
}

.bodyModalIcon {
  width: 25px;
  height: 25px;
}

.icantcall::selection {
  background: none;
  background-color: none;
  cursor: pointer;
}

.icantcall {
  cursor: pointer;
}

@media (min-width: 1920px) {
  .contentCenter {
    width: 100%;
  }
}

@media (min-width: 2560px) {
  .contentCenter {
    width: 90%;
  }
}

@media (min-width: 3840px) {
  .contentCenter {
    width: 70%;
  }
}

.dropdown-toggle::after {
  display: none !important;
}

.dropdown-menu-custom {
  width: 250px;
  /* Ancho personalizado del menú desplegable */
}

/* .show {
    display: block !important;
    opacity: 1;
  } */
.scrollable-div {
  height: 455px;
}

.scrollable-div-section-3 {
  height: 510px;
}
</style>
