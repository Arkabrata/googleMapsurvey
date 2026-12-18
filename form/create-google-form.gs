function createGoogleMapsSurvey() {
var form = FormApp.create('Google Maps - User Experience Survey (BITS Pilani WILP Academic Project)');
form.setDescription('We are M.Tech students at BITS Pilani (WILP) studying user experience with Google Maps for an academic project. The survey takes about 3-4 minutes. Please answer based on your experience in the last 3 months; choose "Not applicable" if a question does not apply to you. Your responses will be used only for academic analysis and reported in aggregate. Participation is voluntary. Thank you for your time!');
form.setConfirmationMessage('Thank you for your input! Your responses will help us understand how people use Google Maps.');
form.setProgressBar(true);
try { form.setEmailCollectionType(FormApp.EmailCollectionType.VERIFIED); } catch (e) { form.setCollectEmail(true); }
form.setLimitOneResponsePerUser(true);
var q1 = form.addMultipleChoiceItem().setTitle('Have you used Google Maps in the last 3 months?').setRequired(true);
var s2 = form.addPageBreakItem().setTitle('Usage (last 3 months)');
q1.setChoices([q1.createChoice('Yes', s2), q1.createChoice('No', FormApp.PageNavigationType.SUBMIT)]);
var numVal = FormApp.createTextValidation().setHelpText('Please enter a number between 0 and 100 (decimals allowed).').requireNumberBetween(0, 100).build();
form.addTextItem().setTitle('In a typical week over the last 3 months, approximately how many hours did you spend using Google Maps?').setHelpText('Include navigation, searching places and checking traffic. Example: 0.5, 2, 6').setRequired(true).setValidation(numVal);
form.addMultipleChoiceItem().setTitle('When you use Google Maps, how do you usually travel?').setChoiceValues(['Driving a car', 'Riding a two-wheeler', 'Public transport (bus / metro / train)', 'Walking', 'Passenger in a cab / auto', 'Not applicable - I don\'t use it while travelling']).setRequired(true);
var cbVal = FormApp.createCheckboxValidation().setHelpText('Please select at most 3 options.').requireSelectAtMost(3).build();
form.addCheckboxItem().setTitle('What have you mainly used Google Maps for in the last 3 months? (Select up to 3)').setChoiceValues(['Navigating to new places', 'Checking traffic before leaving', 'Finding restaurants / shops / services', 'Reading reviews and ratings', 'Sharing live location', 'Public transit routes and timings']).showOtherOption(true).setRequired(true).setValidation(cbVal);
form.addPageBreakItem().setTitle('Experience (last 3 months)');
form.addGridItem().setTitle('In the last 3 months, how accurate has Google Maps\' estimated arrival time (ETA) been in each of these settings?').setRows(['Within your city', 'Highways / intercity travel', 'Small towns / villages']).setColumns(['1 - Very inaccurate', '2', '3', '4', '5 - Very accurate', 'Not applicable']).setRequired(true);
form.addGridItem().setTitle('How much do you agree with each statement?').setRows(['The directions are easy to follow', 'The app is easy to use while travelling', 'The traffic information is accurate', 'The opening hours shown for places are accurate']).setColumns(['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree', 'Not applicable']).setRequired(true);
form.addMultipleChoiceItem().setTitle('In the last 3 months, how many times has Google Maps taken you on an incorrect route (for example, a closed or dead-end road)?').setChoiceValues(['Never', 'Once', '2-3 times', 'More than 3 times', 'Not applicable - I haven\'t used it for navigation']).setRequired(true);
form.addGridItem().setTitle('For each feature, which option best describes your use in the last 3 months?').setRows(['Offline maps (download a map to use without internet)', 'Street View (360-degree street-level photos)', 'Live View (walking directions shown through your phone camera)', 'Saved lists (e.g., favourites, want to go)', 'Live location sharing', 'Lane guidance (shows which lane to take)']).setColumns(['Used regularly', 'Used once or twice', 'Aware, not used', 'Not aware']).setRequired(true);
form.addScaleItem().setTitle('Overall, how satisfied are you with Google Maps?').setBounds(1, 5).setLabels('Very dissatisfied', 'Very satisfied').setRequired(true);
form.addScaleItem().setTitle('How likely are you to continue using Google Maps as your main navigation app in the next 3 months?').setBounds(1, 5).setLabels('Not likely', 'Very likely').setRequired(true);
form.addScaleItem().setTitle('How likely are you to recommend Google Maps to a friend or colleague?').setBounds(0, 10).setLabels('Not at all likely', 'Extremely likely').setRequired(true);
form.addParagraphTextItem().setTitle('What improvements would you suggest for Google Maps?').setRequired(false);
form.addPageBreakItem().setTitle('About you (optional)');
form.addMultipleChoiceItem().setTitle('Your age group').setChoiceValues(['18-24', '25-34', '35-44', '45 and above', 'Prefer not to say']).setRequired(false);
form.addMultipleChoiceItem().setTitle('Where do you mostly live and travel?').setChoiceValues(['Metro city (e.g., Mumbai, Delhi, Bengaluru)', 'Other large city (e.g., Jaipur, Lucknow, Kochi)', 'Smaller town or rural area', 'Prefer not to say']).setRequired(false);
var ss = SpreadsheetApp.create('Google Maps Survey - Responses (RAW, do not edit)');
form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
try { form.setPublished(true); } catch (e) {}
Logger.log('EDIT: ' + form.getEditUrl());
Logger.log('SHARE: ' + form.getPublishedUrl());
Logger.log('SHEET: ' + ss.getUrl());
}
