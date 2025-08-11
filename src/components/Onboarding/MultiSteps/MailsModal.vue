<template>
  <section>

    <h5 class="text-secondary">{{ $t("lang.onBoarding.example_of_email_sequences_genereted_from_your_answers") }}</h5>
    
    <div class="row mb-3">
      <div class="col-md-6">
        <button class="btn
                      small
                      cursor-pointer
                      font-weight-bolder
                      btn-sm btn-primary
                      px-2" type="button" > {{
                          $t("lang.onBoarding.generate_new_example")
                      }}
          </button>

      </div> 
      <div class="col-md-6">
          <a class=" text-primary
                      mt-5" type="button" target="_blank"> {{
                          $t("lang.onBoarding.learn_more_about_our_methodology")
                      }} </a>
      </div>
    </div>
    <div class="container card ">
      <div class="card-body">
            Componente de mails
      </div>
    </div>
    
  </section>
</template>

<script>

export default {

  }
</script>