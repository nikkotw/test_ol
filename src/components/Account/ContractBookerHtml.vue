<template>
    <div id="pdf-content">
      <div class="pdf-container">
        <!-- INGLES -->
        <div class="pdf-page-break"> <!-- pagina 1 -->
          <div>
            <h1>Collaboration Contract – Freelance Booker</h1>
          </div>
          <p>
            Between the undersigned:
          </p>
          <p>
          <ol>
            <li>
              <span class="number">1.</span>
              VIVASYNC MARKETING CONSULTANCY - FZCO, acting on behalf of the company AIVONI, 
              operating the Oliverlist platform, with its registered office located at Building A1,
              Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates, represented
              by Thibault Pons de Vincent in his capacity as General Manager, duly authorized for
              the purposes hereof, hereinafter referred to as "the Company."
            </li>
          </ol>
          </p>
          <p>
            And
          </p>
          <p>
          <ol>
            <li>
              <span class="number">2.</span>
              <!-- VARIABLE NOMBRE DEL BOOKER -->
              {{ booker.nameBooker }}, acting as an independent contractor, hereinafter referred to as "the Booker."
            </li>
          </ol>
          </p>
          <p>
            The following has been agreed upon:
          </p>
          <hr>
          <p>
            Article 1: Purpose of the Contract
          </p>
          <p>
            The purpose of this contract is to define the terms of collaboration between the 
            Company and the Booker for conducting sales prospecting calls and scheduling business 
            appointments on behalf of the clients of the Oliverlist platform.
          </p>
          <p>
            The Booker's mission is to call the prospects identified through the email prospecting 
            campaigns sent by Oliverlist. These prospects initially receive the emails and have the 
            opportunity to schedule an appointment on their own. If the prospects do not schedule an 
            appointment themselves, the Booker is responsible for contacting them by phone to persuade 
            them to set up a meeting with the Company's clients.
          </p>
          <p>
            The Oliverlist platform synchronizes the clients’ calendars, thereby providing access to 
            their availability. The Booker uses a scheduling link similar to Calendly to book appointments 
            directly into the client’s calendar. This is how business appointments are confirmed and assigned.
          </p>
          <hr>
          <p>
            Article 2: Obligations of the Booker
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1.</span>
                Use of the Oliverlist platform:
                  <ul>
                    <li>
                      <span class="number">°</span>
                      The Booker will be assigned a user account granting access to the Leadroom tab, where they will perform:
                      <ol>
                        <li>
                          <span class="number">-</span>
                          Responses to prospecting emails.
                        </li>
                        <li>
                          <span class="number">-</span>
                          Prospecting calls with the goal of scheduling business appointments.
                        </li>
                      </ol> 
                    </li>
                  </ul>
              </li>
              <li>
                <span class="number">2.</span>
                Working hours:
                  <ol>
                    <li>
                      <span class="number">°</span>
                      The Booker agrees to work during the following hours:
                      <ol>
                        <li>
                          <span class="number">-</span>
                          <strong>Monday: </strong>
                            <span v-if="booker.Monday.length">
                              <span v-for="(hour, index) in booker.Monday">
                                {{ index > 0 ? ', ' : '' }}from {{ hour.from }}h to {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Tuesday: </strong>
                            <span v-if="booker.Tuesday.length">
                              <span v-for="(hour, index) in booker.Tuesday">
                                {{ index > 0 ? ', ' : '' }}from {{ hour.from }}h to {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Wednesday: </strong>
                            <span v-if="booker.Wednesday.length">
                              <span v-for="(hour, index) in booker.Wednesday">
                                {{ index > 0 ? ', ' : '' }}from {{ hour.from }}h to {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Thursday: </strong>
                            <span v-if="booker.Thursday.length">
                              <span v-for="(hour, index) in booker.Thursday">
                                {{ index > 0 ? ', ' : '' }}from {{ hour.from }}h to {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Friday: </strong>
                            <span v-if="booker.Friday.length">
                              <span v-for="(hour, index) in booker.Friday">
                                {{ index > 0 ? ', ' : '' }}from {{ hour.from }}h to {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                      </ol> 
                    </li>
                    <li>
                      <span class="number">°</span>
                      These working hours will be configured in the Booker’s account on the Oliverlist platform.
                    </li>
                  </ol>
              </li>
            </ol>
          </p>
        </div>
        <div class="pdf-page-break"> <!-- pagina 2 -->
          <p>
            <ol>
              <li>
                <span class="number">3.</span>
                Attendance:
                <ol>
                  <li>
                    <span class="number">°</span>
                    One hour of work is counted if and only if at least 12 verified 
                    tasks have been completed during that hour.
                  </li>
                  <li>
                    <span class="number">°</span>
                    A task is considered verified only if it corresponds to a phone call made 
                    to a prospect or an email sent to a prospect. Incomplete or unexecuted actions 
                    are not counted.
                  </li>
                  <li>
                    <span class="number">°</span>
                    A margin of 20% is accepted.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Article 3: Compensation
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1.</span>
                Start of the mission and prorating: The contract officially begins once the Booker 
                passes the onboarding test, achieving a score of 45/50 or higher, and then completes 
                a trial on the application under real conditions. This trial, lasting one day, allows 
                the Company to evaluate the quality of the calls and the understanding of the provided 
                guidelines. It may be renewed if necessary. If the trial is successful, the Booker obtains 
                the status of "Level 2" and officially becomes a Booker Merci Hubert.
              </li>
              <br>
              <li>
                <span class="number">2.</span>
                Compensation: The Booker receives a fixed salary, the amount of which is specified in their 
                account settings and depends on the region in which they work. The commission the Booker is 
                entitled to is also detailed in their account and varies by region. The commission can be doubled 
                if the rate of no-shows reported by clients is below 23%. If this rate exceeds 50%, the Company 
                reserves the right to terminate the contract immediately.
              </li>
              <br>
              <li>
                <span class="number">3.</span>
                Work consistency and adjustment of fixed salary: Consistency is defined as the percentage 
                of hours worked compared to the hours specified in this contract. The fixed salary will 
                decrease progressively based on the consistency percentage as follows:
                <ol>
                  <li>
                    <span class="number">°</span>
                    Between 80% and 100% → The Booker receives 100% of their fixed salary.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Less than 80% → The Booker receives a fixed salary adjusted proportionally to their consistency rate.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">4.</span>
                Conditions for continuity: The continuation of the collaboration is subject to the evaluation of three major factors:
                <ol>
                  <li>
                    <span class="number">°</span>
                    Attendance: The Booker must complete at least 12 tasks per hour worked.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Performance: The Booker must schedule an average of 1 appointment per working day.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Quality of work: The Booker must comply with the specifications regarding the quality of prospecting calls and email responses.
                  </li>
                </ol>
              </li>
            </ol>
            A genuine appointment corresponds to a prospect who shows a real interest in having an initial meeting with 
            our client. A simple request for a callback or uncertain interest does not constitute a valid appointment. All 
            calls associated with an appointment are reviewed by our AI. In case of detection of fake appointments, the 
            contract may be terminated immediately.
          </p>
          <hr>
          <p>
            Article 4: Training and Profile Validation
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Access to onboarding:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The candidate gains access to the onboarding phase after completing a virtual interview and having their profile validated by the Merci Hubert team.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
        </div>
        <div class="pdf-page-break"> <!-- pagina 3 -->
          <p>
            <ol>
              <li>
                <span class="number">2. </span>
                Onboarding content:
                <ol>
                  <li>
                    <span class="number">°</span>
                    During onboarding, the Booker will have access to educational resources, including:
                    <ol>
                      <li>
                        <span class="number">-</span>
                        Concrete videos illustrating the use cases the Booker will encounter in the Leadroom.
                      </li>
                      <li>
                        <span class="number">-</span>
                        The Merci Hubert knowledge base, containing detailed guides and procedures.
                      </li>
                    </ol>
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">3. </span>
                Preparation for start: The Booker is encouraged to review these resources and become familiar 
                with the tools and processes. When they feel ready to officially start working on the Leadroom, 
                they can take the Booker test. If they score at least 45 out of 50, they will be invited to complete 
                a practical one-day trial on the application.
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Article 5: Confidentiality
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Confidentiality of the platform and technologies used:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The Oliverlist platform and the technologies used for prospecting are 
                    strictly confidential.
                  </li>
                  <li>
                    <span class="number">°</span>
                    The Booker agrees never to disclose, transmit, or share any information related to 
                    the methodologies, processes, or technologies used by Oliverlist, either during or 
                    after the end of the collaboration.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">2. </span>
                Confidentiality of Oliverlist’s clients:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The Booker agrees to maintain the strictest confidentiality regarding Oliverlist’s clients.
                  </li>
                  <li>
                    <span class="number">°</span>
                    The Booker is strictly prohibited from disclosing to any third party information about the 
                    identity of the clients, the nature of their activities, or the services provided by Oliverlist.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">3. </span>
                Sanctions in case of breach:
                <ol>
                  <li>
                    <span class="number">°</span>
                    Any breach of confidentiality obligations may result in immediate termination of the 
                    contract, without notice or compensation.
                  </li>
                  <li>
                    <span class="number">°</span>
                    The Company reserves the right to take legal action in case of damages resulting 
                    from unauthorized disclosure.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Article 6: Termination
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Termination for non-compliance:
                <ol>
                  <li>
                    <span class="number">°</span>
                    In case of failure to meet attendance, quality, or performance obligations, 
                    the Company reserves the right to terminate the contract without notice.
                  </li>
                  <li>
                    <span class="number">°</span>
                    If the meeting rate (the percentage of verified and completed tasks by the Booker 
                    that result in the successful scheduling of business appointments with prospects) 
                    remains at 0% for a continuous period <strong>until the end of the current month</strong>, 
                    the Company reserves the right to terminate this contract early, without notice or 
                    compensation. This minimum rate may be modified during the Booker’s mission.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">2. </span>
                Termination at the Booker’s initiative:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The Booker may terminate this contract with a 15-day notice period.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
        </div>
        <div class="pdf-page-break"> <!-- pagina 4 -->
          <p>
            Article 7: General Provisions
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Status of the Booker:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The Booker acts as a freelancer and is not bound to the Company by an employment contract.
                  </li>
                  <li>
                    <span class="number">°</span>
                    They are responsible for their own tax and social security declarations.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">2. </span>
                Responsibilities regarding equipment:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The Booker is responsible for providing and funding their own Internet connection 
                    and the necessary equipment to carry out their tasks, including, but not limited to, 
                    a computer, headphones, and any other required equipment.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">3. </span>
                Public Holidays:
                <ol>
                  <li>
                    <span class="number">°</span>
                    The Booker is entitled to French public holidays only and is not required to work on those days.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Done in Paris, on {{ formatDate(booker.date) }}.
          </p>
          <p>
            For VIVASYNC MARKETING CONSULTANCY:
          </p>
          <img src="@/assets/images/booker/firma_contrato_booker.png" class="pdf-firma">
          <p>
            Thibault Pons de Vincent
          </p>
          <p>
            For the Booker: {{ booker.nameBooker }}
          </p>
        </div>
  
        <!-- FIN INGLES -->
        <!-- FRANCES -->
        <div class="pdf-page-break"> <!-- pagina 1 -->
          <div>
            <h1>Contrat de Collaboration – Booker Freelance</h1>
          </div>
          <p>
            Entre les soussignés :
          </p>
          <p>
          <ol>
            <li>
              <span class="number">1.</span>
              VIVASYNC MARKETING CONSULTANCY - FZCO, agissant pour le compte de la Société AIVONI, 
              exploitant la plateforme Oliverlist, dont le siège social est situé à Building A1, Dubai Digital Park, 
              Dubai Silicon Oasis, Dubai, United Arab Emirates, représentée par Thibault Pons de Vincent, 
              en tant que General Manager, dûment habilitée aux fins des présentes, ci-après dénommée "la Société".
            </li>
          </ol>
          </p>
          <p>
            Et
          </p>
          <p>
          <ol>
            <li>
              <span class="number">2.</span>
              <!-- VARIABLE NOMBRE DEL BOOKER -->
              {{ booker.nameBooker }}, agissant en qualité de travailleur indépendant, ci-après dénommé "le Booker".
            </li>
          </ol>
          </p>
          <p>
            Il a été convenu ce qui suit :
          </p>
          <hr>
          <p>
            Article 1 : Objet du Contrat
          </p>
          <p>
            Le présent contrat a pour objet de définir les conditions de collaboration entre la Société et le 
            Booker pour la réalisation d’appels de prospection commerciale et la programmation de rendez-vous 
            commerciaux pour le compte des clients de la plateforme Oliverlist.
          </p>
          <p>
            La mission du Booker consiste à appeler les prospects identifiés par les campagnes d’emails de 
            prospection envoyés par Oliverlist. Les prospects reçoivent initialement ces emails et ont la 
            possibilité de prendre rendez-vous de manière autonome. Si les prospects ne prennent pas rendez-vous 
            eux-mêmes, le Booker est chargé de les contacter par téléphone afin de les convaincre de planifier un rendez-vous 
            avec les clients de la Société.
          </p>
          <p>
            La plateforme Oliverlist synchronise les agendas des clients, donnant ainsi accès aux disponibilités 
            des clients. Le Booker utilise un lien de prise de rendez-vous de type Calendly pour programmer les 
            rendez-vous directement dans l’agenda du client. C’est ainsi que les rendez-vous commerciaux sont validés et attribués.
          </p>
          <hr>
          <p>
            Article 2 : Obligations du Booker
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1.</span>
                Utilisation de la plateforme Oliverlist :
                  <ul>
                    <li>
                      <span class="number">°</span>
                      Le Booker se verra attribuer un compte utilisateur lui permettant d’accéder à l’onglet Leadroom, où il effectuera :
                      <ol>
                        <li>
                          <span class="number">-</span>
                          Des réponses à des emails de prospection.
                        </li>
                        <li>
                          <span class="number">-</span>
                          Des appels de prospection dans le but de programmer des rendez-vous commerciaux.
                        </li>
                      </ol> 
                    </li>
                  </ul>
              </li>
              <li>
                <span class="number">2.</span>
                Horaires de travail :
                  <ol>
                    <li>
                      <span class="number">°</span>
                      Le Booker s’engage à travailler aux horaires suivants :
                      <ol>
                        <li>
                          <span class="number">-</span>
                          <strong>lundi: </strong>
                            <span v-if="booker.Monday.length">
                              <span v-for="(hour, index) in booker.Monday">
                                {{ index > 0 ? ', ' : '' }}de {{ hour.from }}h à {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Mardi: </strong>
                            <span v-if="booker.Tuesday.length">
                              <span v-for="(hour, index) in booker.Tuesday">
                                {{ index > 0 ? ', ' : '' }}de {{ hour.from }}h à {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Mercredi: </strong>
                            <span v-if="booker.Wednesday.length">
                              <span v-for="(hour, index) in booker.Wednesday">
                                {{ index > 0 ? ', ' : '' }}de {{ hour.from }}h à {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Jeudi: </strong>
                            <span v-if="booker.Thursday.length">
                              <span v-for="(hour, index) in booker.Thursday">
                                {{ index > 0 ? ', ' : '' }}de {{ hour.from }}h à {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                        <li>
                          <span class="number">-</span>
                          <strong>Vendredi: </strong>
                            <span v-if="booker.Friday.length">
                              <span v-for="(hour, index) in booker.Friday">
                                {{ index > 0 ? ', ' : '' }}de {{ hour.from }}h à {{ hour.to }}h
                              </span>
                            </span>
                        </li>
                      </ol> 
                    </li>
                    <li>
                      <span class="number">°</span>
                      Ces horaires seront configurés dans le compte du Booker sur la plateforme Oliverlist.
                    </li>
                  </ol>
              </li>
            </ol>
          </p>
        </div>
        <div class="pdf-page-break">         <!-- pagina 2 -->
          <p>
            <ol>
              <li>
                <span class="number">3.</span>
                Assiduité :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Une heure de travail est comptabilisée si et seulement si au moins 12 
                    tâches vérifiées ont été effectuées durant cette heure.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Une tâche est considérée comme vérifiée uniquement si elle correspond à un 
                    appel téléphonique passé à un prospect ou un email envoyé à un prospect. 
                    Les actions incomplètes ou non exécutées ne sont pas comptabilisées.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Une marge de 20% est acceptée.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Article 3 : Rémunération
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1.</span>
                Début de la mission et proratisation: Le contrat débute officiellement à partir 
                du moment où le Booker passe le test lors de l’onboarding, obtient un score supérieur 
                ou égal à 45/50, puis effectue un essai sur l’application dans des conditions réelles. 
                Cet essai, d’une durée d’une journée, permet à la Société d’évaluer la qualité des appels et 
                la compréhension des règles transmises. Il peut être renouvelé si nécessaire. Si l’essai est concluant, 
                le Booker obtient le statut "Level 2" et devient officiellement Booker Merci Hubert.
              </li>
              <br>
              <li>
                <span class="number">2.</span>
                Rémunération : Le Booker bénéficie d’un salaire fixe, dont le montant est inscrit dans les 
                paramètres de son compte et dépend de la région dans laquelle il travaille. La commission à 
                laquelle le Booker a droit est également précisée dans son compte et dépend de sa région. La 
                commission peut être doublée si le taux de meetings signalés absents par les clients est inférieur 
                à 23%. Si ce taux dépasse 50%, la Société se réserve le droit de mettre fin au contrat immédiatement.
              </li>
              <br>
              <li>
                <span class="number">3.</span>
                Consistance du travail et ajustement du salaire fixe : La consistency est définie comme le pourcentage 
                d'heures de travail effectuées par rapport aux heures définies dans ce contrat. Dégressivité du salaire 
                fixe en fonction du pourcentage de consistency :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Entre 80 et 100% → Le Booker reçoit 100% de son salaire fixe.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Moins de 80% → Le Booker reçoit un salaire fixe pondéré par son taux de consistency.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">4.</span>
                Conditions de continuité : La continuité de la collaboration est soumise à 
                l’évaluation de trois facteurs majeurs :
                <ol>
                  <li>
                    <span class="number">°</span>
                    L’assiduité : Le Booker doit effectuer au moins 12 tâches par heure travaillée.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Les performances : Le Booker doit programmer en moyenne 1 rendez-vous par jour ouvré.
                  </li>
                  <li>
                    <span class="number">°</span>
                    La qualité du travail : Le Booker doit respecter le cahier des charges en termes de qualité 
                    des appels de prospection et des réponses aux emails.
                  </li>
                </ol>
              </li>
            </ol>
            Un vrai rendez-vous correspond à un prospect qui manifeste un réel intérêt pour effectuer une première 
            entrevue avec notre client. Une simple demande de rappel ou un intérêt incertain ne constitue pas un 
            rendez-vous valable. Tous les appels associés à un rendez-vous sont réécoutés par notre IA. En cas de 
            détection de faux rendez-vous, le contrat peut être immédiatement résilié.
          </p>
          <hr>
          <p>
            Article 4 : Formation et Validation du Profil
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Accès à l'onboarding :
                <ol>
                  <li>
                      <span class="number">°</span>
                      Le candidat accède à la phase d'onboarding après avoir effectué une interview virtuelle et 
                      obtenu la validation de son profil par les équipes de Merci Hubert.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
        </div>
        <div class="pdf-page-break"> <!-- pagina 3 -->
          <p>
            <ol>
              <li>
                <span class="number">2. </span>
                Contenu de l'onboarding :

                <ol>
                  <li>
                    <span class="number">°</span>
                    Durant l'onboarding, le Booker aura accès à des ressources pédagogiques, notamment :
                    <ol>
                      <li>
                        <span class="number">-</span>
                        Des vidéos concrètes illustrant les cas d'usage auxquels il sera confronté dans la Leadroom.
                      </li>
                      <li>
                        <span class="number">-</span>
                        La base de connaissances de Merci Hubert, contenant des guides et des procédures détaillées.
                      </li>
                    </ol>
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">3. </span>
                Préparation au démarrage : Le Booker est encouragé à consulter ces ressources et à se 
                familiariser avec les outils et processus. Lorsqu'il se sentira prêt à débuter officiellement 
                sur la Leadroom, il pourra passer le test des bookers. S’il obtient au moins 45/50, il sera 
                alors invité à effectuer une journée d’essai concrète sur l’application.
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Article 5 : Confidentialité
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Confidentialité de la plateforme et des technologies utilisées :
                <ol>
                  <li>
                    <span class="number">°</span>
                    La plateforme Oliverlist et les technologies utilisées 
                    pour la prospection sont strictement confidentielles.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Le Booker s’engage à ne jamais divulguer, transmettre ou partager toute 
                    information relative aux méthodologies, processus ou technologies employées 
                    par Oliverlist, que ce soit durant ou après la fin de la collaboration.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">2. </span>
                Confidentialité des clients d’Oliverlist :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Le Booker s’engage à respecter la plus stricte confidentialité 
                    concernant les clients d’Oliverlist.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Il lui est formellement interdit de divulguer à un tiers des informations sur 
                    l’identité des clients, la nature de leurs activités ou les services fournis par Oliverlist.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">3. </span>
                Sanctions en cas de violation :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Toute violation des obligations de confidentialité pourra entraîner une 
                    résiliation immédiate du contrat, sans préavis ni compensation.
                  </li>
                  <li>
                    <span class="number">°</span>
                    La Société se réserve le droit d’engager des poursuites judiciaires en 
                    cas de préjudice résultant d’une divulgation non autorisée.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Article 6 : Résiliation
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Résiliation pour non-conformité :
                <ol>
                  <li>
                    <span class="number">°</span>
                    En cas de non-respect des obligations d’assiduité, de qualité ou de performances, 
                    la Société se réserve le droit de résilier le contrat sans préavis.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Si le meeting rate (pourcentage de tâches vérifiées et effectuées par le Booker qui 
                    aboutissent à la programmation effective de rendez-vous commerciaux avec les prospects) 
                    du Booker demeure à 0% pendant une période continue de <strong>à la fin du mois en cours</strong>, la 
                    Société se réserve le droit de résilier le présent contrat de manière anticipée, sans 
                    préavis ni indemnité. Ce taux minimum pourra être modifié au cours de la mission du Booker.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">2. </span>
                Résiliation à l’initiative du Booker :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Le Booker peut résilier le présent contrat avec un préavis de 15 jours.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
        </div>
        <div class="pdf-page-break"> <!-- pagina 4 -->
          <p>
            Article 7 : Dispositions Générales
          </p>
          <p>
            <ol>
              <li>
                <span class="number">1. </span>
                Statut du Booker :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Le Booker agit en qualité de freelance et n’est pas lié à la Société par un contrat de travail.
                  </li>
                  <li>
                    <span class="number">°</span>
                    Il est responsable de ses propres déclarations fiscales et sociales.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">2. </span>
                Responsabilités en matière d'équipement :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Le Booker est responsable de fournir et de financer sa propre connexion Internet 
                    et le matériel nécessaire à l'exécution de ses missions, incluant notamment un ordinateur, 
                    un casque audio et tout autre équipement requis.
                  </li>
                </ol>
              </li>
              <li>
                <span class="number">3. </span>
                Jours fériés :
                <ol>
                  <li>
                    <span class="number">°</span>
                    Le Booker a droit aux jours fériés français uniquement et n'est pas tenu de travailler durant ces jours.
                  </li>
                </ol>
              </li>
            </ol>
          </p>
          <hr>
          <p>
            Fait à Paris, le {{ formatDate(booker.date) }}.
          </p>
          <p>
            Pour VIVASYNC MARKETING CONSULTANCY :
          </p>
          <img src="@/assets/images/booker/firma_contrato_booker.png" class="pdf-firma">
          <p>
            Thibault Pons de Vincent
          </p>
          <p>
            Pour le Booker : {{ booker.nameBooker }}
          </p>
        </div>
        <!-- FIN FRANCES -->
      </div>
    </div>
  </template>
  <script>
  import { mapState } from "vuex";
  import moment from "moment";
  
  export default {
    props: {
      booker: {
        type: Object,
        required: true
      }
    },
    data(){
      return{
        Monday: [],
        Tuesday: [],
        Wednesday: [],
        Thursday: [],
        Friday: [],
        date: '',
        nameBooker: '',
      }
    },
    computed: {
      ...mapState({
        user: (state) => state.authentication.user,
      }),
    },
    methods: {
      formatDate(date) {
      return date.split(" ")[0];
      },
    },
  };
  </script>
  
  <style scoped>
  /* .pdf-container .pdf-page-break {
    position: relative;
    height: 1000px;
  }
  .pdf-container .pdf-page-break:before {
    display: block;
    content: "";
    position: absolute;
    border: solid 3px red;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    height: 1000px;
  } */
  #pdf-content {
    width: 210mm; /* Ancho de A4 en milímetros */
    height: auto; /* Deja que la altura sea dinámica */
    margin: 0 auto; /* Centra el contenido */
  }
  @media print, screen {
    #pdf-content {
      width: 800px;
      margin: 0 auto;
    }
  }
  .pdf-container {
    font-size: 16px;
    padding: 20px;
    line-height: 1.5;
  }
  .pdf-container .pdf-page-break {
    position: relative;
    padding-top: 40px;
  }
  .pdf-container .table-header {
    padding: 0px 20px 40px 20px;
  }
  .pdf-container h1 {
    font-size: 1em;
    background: #5155ec;
    color: #ffffff;
    padding: 10px 20px;
    margin-bottom: 20px;
    text-align: center;
    position: relative;
  }
  .pdf-container .pdf-firma {
    width: 15%;
    margin-right: 550px;
  }
  .pdf-container h1 span {
    font-size: 0.9em;
    position: absolute;
    left: 20px;
    text-align: left;
  }
  .pdf-container h2 {
    font-size: 0.85em;
    border-bottom: 2px solid;
    margin: 0px 15px 20px 15px;
    padding: 10px;
  }
  .pdf-container h3 {
    font-size: 0.8em;
    padding: 10px;
    margin: 0px 15px 0px 15px;
  }
  .pdf-container h4 {
    text-align: center;
  }
  .pdf-container p {
    font-size: 0.78em;
    margin-bottom: 10px;
    padding: 0px 30px;
    text-align: justify;
  }
  .pdf-container ol,
  .pdf-container li {
    margin: 0;
    padding: 0;
  }
  .pdf-container ol {
    counter-reset: foo;
    display: table;
    margin-bottom: 20px;
    margin-left: 20px;
  }
  .pdf-container li {
    list-style: none;
    counter-increment: foo;
    display: table-row;
  }

  .pdf-container hr {
    width: 75%;
    height: 1px;              
    background-color: black; 
    border: none;
    margin: 2rem auto 2rem auto;             
  }
  
  /* li::before {
    content: counter(foo) ".";
    display: table-cell;
    text-align: right;
    padding-right: 0.3em;
    color: transparent;
  } */
  
  .pdf-container li span.number {
    display: table-cell;
    text-align: right;
    padding-right: 0.3em;
  }
  .pdf-container li span.text {
    display: table-cell;
    text-align: left;
    padding-right: 0.3em;
  }
  </style>