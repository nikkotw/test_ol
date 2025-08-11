<template>
    <div class="row">
        <div v-if="loading" class="col-12">
            <div class="container mt-4">
                <div  class="text-center">
                    <div class="spinner-border text-primary" role="status">
                        <span class="sr-only">Cargando...</span>
                    </div>
                </div>
            </div>
        </div>
    
        <div v-else class="col-12" >
          
          <h4 class="ml-1 my-2">Domains</h4>
              
            <table class="w-100  table table-responsive table-hover">                
                <thead class="">
                    <tr>
                        <th class="p-1 m-0"></th>
                        <th 
                            class="p-2 small font-weight-bold"
                            v-for="entry in domains" :key="entry.domain_date"
                        >
                            {{entry.domain_date}}
                        </th>
                    </tr>
                </thead>

                <tbody>
                    <tr 
                        v-for="row in rows" 
                        :key="row.key" 
                        class="text-right"
                        :class="row.isBold ? 'font-weight-bold' : ''">
                        <th class="text-center">{{ row.label }}</th>
                        <td v-for="entry in domains" :key="entry.domain_date + row.key">
                            {{ entry[row.key] }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  </template>
  
  <script>

import {  
  monitorService,  
} from "@/_services";

  export default {
    name: 'InvoiceControl',
    data() {
      return {
        domains: [],
        loading: true,
        rows: [
          { key: 'new', label: 'New', isBold: false },
          { key: 'renew', label: 'Renewal', isBold: false },
          { key: 'total', label: 'Total', isBold: true }
        ]
      };
    },
    methods: {            
        getDataDomains() {
            monitorService.getDomainsTotal()
            .then((res) => {
                if (!res.error) {
                    this.domains = res.result;
                    this.loading = false;
                }
            })
            .catch(err => console.error('Error al cargar:', err))
      },      
    },
    mounted() {
      this.getDataDomains();
    }
  };
  </script>
    