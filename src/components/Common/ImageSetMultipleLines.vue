<template>
    <div class="">
    <!-- <div class="user-profile-collection"></div> -->
    
      <template v-if="users.length > 0">
        
        <div v-for="(user, index) in users"  :key="user.id"   class="user-profile-collection">
          <div 
            class="user-photo mr-1"
            :style="{ 
              backgroundImage: `url(${(user.photo) ? user.photo : person})`,
              left: `${index * 20}px`            
            }"
            :title="user.name"        
            :id="'olivertooltip-' + index"
            data-toggle="tooltip"
            @click="goToUser(user.id)"
            >            
          </div>
          <div>
            <span class="text-primary" @click="goToUser(user.id)">{{  user.name }}</span> - {{  user.status }} - {{ user.cold_meeting_rate }} - {{ user.hours_worked }}
          </div>  
        </div>       
        
      </template>
    </div>
  </template>
  
  <script>
  
  import $ from "jquery";
  import { usersService } from "@/_services";

  export default {
    props: {
      client_id: {
        type: String,
        default: null,
      },
      target_id: {
        type: String,
        default: null,
      },
    },

    created() {
      this.getUsersBooker(this.client_id, this.target_id);
    },

    data() {
      return {
        users: [],
        person: 'data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiBoZWlnaHQ9IjMyIiB3aWR0aD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzkwY2FmOSIvPjxjaXJjbGUgY3g9IjE2IiBjeT0iMTIiIHI9IjUiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTE2IDE4Yy02LjYgMC0xMiA0LjItMTIgOXYxYzAgMS4xLjkgMiAyIDJoMjhjMS4xIDAgMi0uOSAyLTJ2LTFjMC00LjgtNS40LTktMTItOXoiIGZpbGw9IndoaXRlIi8+PC9zdmc+'
      };
    },

    methods: {
      goToUser(user_id) {
        window.open("/users/" + user_id, "_blank");
      },
      getUsersBooker(client_id, target_id) {

        if(this.client_id != '' && this.client_id != null) {

          usersService.getUserBookerByClient(client_id)
          .then((res) => {
            if (res !== undefined) {
              this.users = res.result;

              this.$nextTick(() => {
                $('[data-toggle="tooltip"]').tooltip(); // activa todos los tooltips
              });

            }
          })
          .catch((err) => {
            console.log(err);
          });
        } else {
          usersService.getUserBookerByTarget(this.target_id)
          .then((res) => {
            if (res !== undefined) {
              this.users = res.result;
            }
          })
          .catch((err) => {
            console.log(err);
          });
        }        
      },
    },

  };

  
  </script>
  
  <style scoped>
  .user-profile-collection {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
  }
  
  .user-photo {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
    border: 2px solid #fff; 
    transition: transform 0.2s ease-in-out;
  }
  
  .user-photo:hover {
    transform: scale(1.1); 
  }
  </style>
  