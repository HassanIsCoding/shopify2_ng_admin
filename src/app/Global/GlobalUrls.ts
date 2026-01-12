






import { Injectable } from '@angular/core';


@Injectable()

export  class  GlobalUrls {

    //BaseUrl = 'http://localhost:83/api/'; // deployed on local IIS server. trying on Apr-04-2021

    //BaseUrl = 'https://campus101api.azurewebsites.net/api/';  //UAE North Created on Mar-06,2021
    
    BaseUrl_shopify2 = 'https://localhost:7055/';  
    //BaseUrl  = environment.baseUrl; // if ng-build or ng-serve is used, system will use environment(non-production) file and for ng-build--prod, environment.prod file will be used.
    
    Azure_Blob_URL_Images_folder =  'https://blobcampusportal01.blob.core.windows.net/images/';
    Azure_Blob_URL_Temp_folder =  'https://blobcampusportal01.blob.core.windows.net/temp/';

    

    //country
    Url_Wtek_CountryListGetAll      = this.BaseUrl_shopify2 + 'WtekLocationCountry/SelectAll';
    Url_Wtek_CountryListPostAll     = this.BaseUrl_shopify2 + 'WtekLocationCountry/PostAll';
    Url_Wtek_cmbCountry             = this.BaseUrl_shopify2 + 'WtekLocationCountry/cmbActive';


    //State
    Url_Wtek_StateListGetAll    = this.BaseUrl_shopify2 + 'WtekLocationState/SelectAll';
    Url_Wtek_StateListPostAll   = this.BaseUrl_shopify2 + 'WtekLocationState/PostAll';
    Url_Wtek_cmbState           = this.BaseUrl_shopify2 + 'WtekLocationState/cmbActive';

    //City
    Url_Wtek_CityListGetAll     =  this.BaseUrl_shopify2 + 'WtekLocationCity/SelectAll';
    Url_Wtek_CityListPostAll    =  this.BaseUrl_shopify2 + 'WtekLocationCity/PostAll';
    Url_Wtek_cmbCity            =  this.BaseUrl_shopify2 + 'WtekLocationCity/cmbActive';

    //City-Area
    Url_Wtek_CityAreaListGetAll     =  this.BaseUrl_shopify2 + 'WtekLocationCityArea/SelectAll';
    Url_Wtek_CityAreaListPostAll    =  this.BaseUrl_shopify2 + 'WtekLocationCityArea/PostAll';
    Url_Wtek_cmbCityArea            =  this.BaseUrl_shopify2 + 'WtekLocationCityArea/cmbActive';

    //Client
    Url_Wtek_Client_GetAll      = this.BaseUrl_shopify2 +    'Client01/SelectAll';
    Url_Wtek_Client_PostAll     = this.BaseUrl_shopify2 +    'Client01/PostAll';
    Url_Wtek_cmbClient_         = this.BaseUrl_shopify2 +    'Client01/cmbActive';

    
    //InstituteHeadOffice
    Url_Wtek_InstituteHeadOffice_GetAll     = this.BaseUrl_shopify2 + 'ClientInstituteHeadOffice/SelectAll';
    Url_Wtek_InstituteHeadOffice_PostAll    = this.BaseUrl_shopify2 + 'ClientInstituteHeadOffice/PostAll';
    Url_Wtek_InstituteHeadOffice_cmbClient  = this.BaseUrl_shopify2 + 'ClientInstituteHeadOffice/cmbActive';

    //WebClientApp

    //#region Login

    //Url_ClientAppLogin = this.BaseUrl + '1002/101';
    Url_ClientAppLogin = 'https://localhost:7068/api/authorization/login';
   
    url_fetch_menu  = this.BaseUrl_shopify2 + 'api/SuperAdmin/Cat_SubCat_Get';

    _1002_104_fetch_All_Initial_Data_In_One_Api_Hit_Session_Class_Sections  = this.BaseUrl_shopify2 + '1002/104';

    //#endregion
    
    //Client-Lists
    Url_1035_101_ClientLists_SaveUpdateLists                = this.BaseUrl_shopify2 + '1035/101'  //Post //api/DropDownList/SaveUpdateLists
    Url_1035_102_ClientLists_FetchList01_TheNames           = this.BaseUrl_shopify2 + '1035/102'  //Post //api/DropDownList/SaveUpdateLists
    Url_1035_103_ClientLists_Fetch_AnyListLevel_ByParentID  = this.BaseUrl_shopify2 + '1035/103'  //Post //api/DropDownList/SaveUpdateLists
    Url_1035_104_ClientLists_Fetch_AllData                  = this.BaseUrl_shopify2 + '1035/104'  //Post //api/DropDownList/SaveUpdateLists


    //admin-Lists
    Url_1036_01_admin_Lists_SaveUpdateLists                           = this.BaseUrl_shopify2 + '1036/101'  
    Url_1036_02_admin_Lists_FetchList01_TheNames                      = this.BaseUrl_shopify2 + '1036/102'  
    Url_1036_03_admin_Lists_Fetch_AnyListLevel_ByParentID             = this.BaseUrl_shopify2 + '1036/103'  
    Url_1036_04_admin_Lists_Fetch_AnyListLevel_ByParentID_ActiveOnly  = this.BaseUrl_shopify2 + '1036/104'  
    Url_1036_05_admin_Lists_Fetch_All_Active_Data                     = this.BaseUrl_shopify2 + '1036/105'  


    //AdminPhone
    Url_Wtek_AdminApp_AddnUpdatePhoneNumbers_ByParentID = this.BaseUrl_shopify2 + 'AdminPhone/AddnUpdate'  //Post
    Url_Wtek_AdminApp_FetchPhoneNumbers_ByParentID      = this.BaseUrl_shopify2 + 'AdminPhone/FetchByParentID'  //Post

    //AdminGenericNotes
    Url_Wtek_AdminApp_FetchGenericNotes_ByParentID      = this.BaseUrl_shopify2 + 'AdminGenericNotes/FetchByParentID'  //Post
    Url_Wtek_AdminApp_AddnUpdateGenericNotes_ByParentID = this.BaseUrl_shopify2 + 'AdminGenericNotes/AddnUpdate'  //Post

    //Client
        Url_Wtek_AdminApp_AddOrUpdateRangeOfClients     =   this.BaseUrl_shopify2 + 'Client/AddOrUpdateRange'; //post  
        Url_Wtek_AdminApp_SelectAllClients              =   this.BaseUrl_shopify2 + 'Client/SelectAll'; //post  
        Url_Wtek_AdminApp_SelectActiveClientsOnly       =   this.BaseUrl_shopify2 + 'Client/ActiveOnly'; //post  
    
    //Campus
        //Url_1009_101_Campus_AddOrUpdateRangeOfCampus              = this.BaseUrl + '1009/101'; //post  
        Url_1009_102_Campus_SelectAllCampus                       = this.BaseUrl_shopify2 + '1009/102'; //post  
        Url_1009_103_Campus_SelectActiveCampusesOnly              = this.BaseUrl_shopify2 + '1009/103'; //post  
        Url_1009_104_Campus_SaveUpdateCampusList                    = this.BaseUrl_shopify2 + '1009/104'; //post  
        Url_1009_105_Campus_Select_Active_Assigned                = this.BaseUrl_shopify2 + '1009/105'; //post  

         //Person
         Url_1003_101_ClientApp_FetchUserIDViaEmailAndClientID          = this.BaseUrl_shopify2 + '1003/101'   
         Url_1003_102_Fetch_Staff_LessColumns_Both_ActiveInactive       = this.BaseUrl_shopify2 + '1003/102' 
         Url_1003_103_ChangepasswordFromOldToNew                              = this.BaseUrl_shopify2 + '1003/103' 
     
         Url_1003_104_AddnUpdateInitialPerson_ByParentID                = this.BaseUrl_shopify2 + '1003/104' 
         Url_1003_105_Fetch_Staff_LessColumns_ActiveOnly                = this.BaseUrl_shopify2 + '1003/105'              
         Url_1003_106_SaveUpdateSingleStaff_ByParentID                  = this.BaseUrl_shopify2 + '1003/106'            
         Url_1003_107_Fetch_Single_vmHrPerson_FullColumns               = this.BaseUrl_shopify2 + '1003/107'            
         Url_1003_108_IsThisEmployeeCodeAvailable                       = this.BaseUrl_shopify2 + '1003/108'
         Url_1003_109_Fetch_All_vm_Hr_Person_Types_Stu_StaffAdmin_StaffTeaching =    this.BaseUrl_shopify2 +   '1003/109';
         Url_1003_110_SaveUpdate_vm_Hr_Person_Types_Stu_StaffAdmin_StaffTeaching =   this.BaseUrl_shopify2 +   '1003/110';
 

    // Family
        Url_1004_101_Family_AddUpdate          = this.BaseUrl_shopify2 + '1004/101';
        Url_1004_102_Family_Fetch_All          = this.BaseUrl_shopify2 + '1004/102';
        Url_1004_103_Family_Fetch_ActiveOnly   = this.BaseUrl_shopify2 + '1004/103';
        

    // Staff | Campus-Level-Staff
        Url_1005_101_Fetch_Exisiting_Pending_Staff_of_a_Campus = this.BaseUrl_shopify2 + '1005/101';
        Url_1005_102_Submit_Staff_Against_One_or_Many_Campuses = this.BaseUrl_shopify2 + '1005/102';

    // Sessions
        Url_1010_101_Session_FetchAll                                = this.BaseUrl_shopify2 + '1010/101';
        Url_1010_102_Session_FetchOnlyActiveSessionsOfACampus        = this.BaseUrl_shopify2 + '1010/102';
        Url_1010_103_Session_AddOrUpdateRange                        = this.BaseUrl_shopify2 + '1010/103';
        Url_1010_104_Session_FetchAllActiveInactiveAndPending        = this.BaseUrl_shopify2 + '1010/104';
        Url_1010_105_Session_SaveSessionsOfACampus                   = this.BaseUrl_shopify2 + '1010/105';

        Url_1010_106_Sessions_Fetch_All_Sessions_of_All_Campuses_ofthisClient_ActiveOnly                 = this.BaseUrl_shopify2 + '1010/106';


    // Attribute 01
        Url_Attribute01_FetchAll                                        = this.BaseUrl_shopify2 + 'Attribute01/FetchAll';
        Url_Attribute01_AddOrUpdateRangeForClient                       = this.BaseUrl_shopify2 + 'Attribute01/AddOrUpdateRangeForClient';
        Url_Attribute01_FetchExistingAndPendingForCampus                = this.BaseUrl_shopify2 + 'Attribute01/FetchExistingAndPendingForCampus';
        Url_Attribute01_FetchOnlyActiveForCampusAttribute01             = this.BaseUrl_shopify2 + 'Attribute01/FetchOnlyActiveForCampusAttribute01';
        Url_Attribute01_SaveForCampusAttribute01                        = this.BaseUrl_shopify2 + 'Attribute01/SaveForCampusAttribute01';

    // AdminDepartments 01
        Url_1208_101_AdminDepartments_FetchAll                                   = this.BaseUrl_shopify2 + '1208/101';
        Url_1208_102_AdminDepartments_AddOrUpdateRangeForClient                  = this.BaseUrl_shopify2 + '1208/102';
        Url_1208_103_AdminDepartmentsCampus_FetchExistingAndPendingForCampus     = this.BaseUrl_shopify2 + '1208/103';
        Url_1208_104_AdminDepartments_FetchOnlyActiveForCampus                   = this.BaseUrl_shopify2 + '1208/104';
        Url_1208_105_AdminDepartments_SaveForCampus                              = this.BaseUrl_shopify2 + '1208/105';

        // AdminDeptDesig
        Url_1209_101_AdminDeptDesig_FetchExistingCombinations                   = this.BaseUrl_shopify2 + '1209/101';
        Url_1209_102_AdminDeptDesig_FetchExistingPending_DesigOfDept            = this.BaseUrl_shopify2 + '1209/102';
        Url_1209_103_AdminDeptDesig_AddOrUpdateRange_vmAdminDeptDesig           = this.BaseUrl_shopify2 + '1209/103';


        // StaffDesignation

        Url_1210_101_vmStaffDesignation_ExistingPendingDesinOfAStaff            = this.BaseUrl_shopify2 + '1210/101';    
        Url_1210_102_vmStaffDesignation_AddOrUpdateRange_vmAdminDeptDesig       = this.BaseUrl_shopify2 + '1210/102';
        Url_1210_103_vmStaffDesignation_FetchAllStaffByDeptDesigID              = this.BaseUrl_shopify2 + '1210/103';

    // image testing
        Url_1210_104_testingFileUpload              = this.BaseUrl_shopify2 + '1210/104';

    // files
        Url_1211_101_All_Files_Of_All_Categories_Using_ParentID_NotHardCoddedCategories = this.BaseUrl_shopify2 + '1211/101';
        // 102_fetch_All_Files_Of_All_Categories_Using_ParentID_HardCoded
        
        Url_1211_103_AddFileStatusInDB                                          = this.BaseUrl_shopify2 + '1211/103';
        Url_1211_104_Get_SAS                                                    = this.BaseUrl_shopify2 + '1211/104';
        Url_1211_105_UpdateFilesInAzureBlob_n_DB                                = this.BaseUrl_shopify2 + '1211/105';
        Url_1211_106_Fetch_Active_Files_Using_ParentID_NotHardCoddedCategories  = this.BaseUrl_shopify2 + '1211/106';
        Url_1211_107_FixedFiles_Fetch_Existing_n_Pending                        = this.BaseUrl_shopify2 + '1211/107';
        Url_1211_108_FixedFiles_Save_Update                                     = this.BaseUrl_shopify2 + '1211/108';


    // Classes
        Url_1011_101_Classes_FetchAll                                                    = this.BaseUrl_shopify2 + '1011/101';
        Url_1011_102_Classes_AddOrUpdateRangeForClient                                   = this.BaseUrl_shopify2 + '1011/102';
        Url_1011_103_Classes_FetchAllActiveInactiveAndPendingClassesOfCampus             = this.BaseUrl_shopify2 + '1011/103';
        Url_1011_104_Classes_FetchOnlyActiveClassesOfSessionCampus                       = this.BaseUrl_shopify2 + '1011/104';
        Url_1011_105_Classes_SaveClassesOfCampus                                         = this.BaseUrl_shopify2 + '1011/105';
        Url_1011_106_Fetch_Existing_Combinations_ClassM2MSections_ActiveOnly             = this.BaseUrl_shopify2 + '1011/106';
        
       
        Url_1011_107_Exams_FetchExistingCombinationsOnly_ClassSectionsTermsExams    = this.BaseUrl_shopify2 + '1011/107';
        Url_1011_110_Exams_FetchExistingAndPendingExamsOfClassSectionsTermsExams    = this.BaseUrl_shopify2 + '1011/110';
        Url_1011_111_Exams_ClassSectionTermExamsVm_AddOrUpdateRange                 = this.BaseUrl_shopify2 + '1011/111';

         //Exams
         Url_1217_101_Exams_FetchAllForClient                = this.BaseUrl_shopify2 + '1217/101';
         Url_1217_102_Exams_FetchActiveForClient             = this.BaseUrl_shopify2 + '1217/102';
         Url_1217_103_Exams_AddOrUpdateForClient             = this.BaseUrl_shopify2 + '1217/103';
         Url_1217_104_Exams_AddUpdateForCampus               = this.BaseUrl_shopify2 + '1217/104';
         Url_1217_105_Exams_FetchExistingPendingForCampus    = this.BaseUrl_shopify2 + '1217/105';
         Url_1217_106_Exams_Fetch_All_SubExams_SubTest_SubAssign    = this.BaseUrl_shopify2 + '1217/106';
         Url_1217_107_Exams_Submit_All_SubExams_SubTest_SubAssign    = this.BaseUrl_shopify2 + '1217/107';
         

    // StaffDesignations
        Url_StaffDesignations_FetchAllForClient                         = this.BaseUrl_shopify2 + 'StaffDesignations/FAllFCL';
        Url_StaffDesignations_FetchActiveForClient                      = this.BaseUrl_shopify2 + 'StaffDesignations/FAFCL';
        Url_StaffDesignations_AddOrUpdateForClient                      = this.BaseUrl_shopify2 + 'StaffDesignations/AUFCL';
        Url_StaffDesignations_AddUpdateForCampus                        = this.BaseUrl_shopify2 + 'StaffDesignations/AUFC';
        Url_StaffDesignations_FetchAllActiveInactiveAndPendingForCampus = this.BaseUrl_shopify2 + 'StaffDesignations/FAAIAPFC';

   
    // ResultGrades
        Url_ResultGrades_FetchAllForClient                         = this.BaseUrl_shopify2 + 'ResultGrades/FAllFCL';
        Url_ResultGrades_FetchActiveForClient                      = this.BaseUrl_shopify2 + 'ResultGrades/FAFCL';
        Url_ResultGrades_AddOrUpdateForClient                      = this.BaseUrl_shopify2 + 'ResultGrades/AUFCL';
        Url_ResultGrades_AddUpdateForCampus                        = this.BaseUrl_shopify2 + 'ResultGrades/AUFC';
        Url_ResultGrades_FetchAllActiveInactiveAndPendingForCampus = this.BaseUrl_shopify2 + 'ResultGrades/FAAIAPFC';

    // Sections
        Url_1013_101_Sections_Fetch_All_ClientLevel                          = this.BaseUrl_shopify2 + '1013/101';
        Url_1013_102_Sections_Fetch_Active_Sections_Client_Level             = this.BaseUrl_shopify2 + '1013/102';
        Url_1013_103_Sections_AddUpdate_Client_Level                         = this.BaseUrl_shopify2 + '1013/103';
        Url_1013_104_Sections_AddUpdate_Campus_level                         = this.BaseUrl_shopify2 + '1013/104';
        Url_1013_105_Sections_AddUpdate_Class_level                          = this.BaseUrl_shopify2 + '1013/105';
        Url_1013_106_Sections_Fetch_Existing_n_Pending_Campus_Level          = this.BaseUrl_shopify2 + '1013/106';
        Url_1013_107_Sections_Fetch_Existing_n_Pending_Class_Level           = this.BaseUrl_shopify2 + '1013/107';

    // SubjectDepartments
        Url_SubjectDepartments_FetchAllForClient                         = this.BaseUrl_shopify2 + 'SubjectDepartments/FAllFCL';
        Url_SubjectDepartments_FetchActiveForClient                      = this.BaseUrl_shopify2 + 'SubjectDepartments/FAFCL';
        Url_SubjectDepartments_AddOrUpdateForClient                      = this.BaseUrl_shopify2 + 'SubjectDepartments/AUFCL';
        Url_SubjectDepartments_AddUpdateForCampus                        = this.BaseUrl_shopify2 + 'SubjectDepartments/AUFC';
        Url_SubjectDepartments_FetchAllActiveInactiveAndPendingForCampus = this.BaseUrl_shopify2 + 'SubjectDepartments/FAAIAPFC';

    // Subjects
        Url_1215_101_Subjects_FetchAllForClient                         = this.BaseUrl_shopify2 + '1215/101';
        Url_1215_102_Subjects_FetchActiveForClient                      = this.BaseUrl_shopify2 + '1215/102';
        Url_1215_103_Subjects_AddOrUpdateForClient                      = this.BaseUrl_shopify2 + '1215/103';
        Url_1215_104_Subjects_AddUpdateForCampus                        = this.BaseUrl_shopify2 + '1215/104';
        Url_1215_105_Subjects_FetchAllActiveInactiveAndPendingForCampus = this.BaseUrl_shopify2 + '1215/105';

        Url_1215_106_Subjects_fetch_By_CampusSessionClassSectionTermID =    this.BaseUrl_shopify2 + '1215/106';
        Url_1215_107_Subjects_SaveUpdate_For_Terms =                        this.BaseUrl_shopify2 + '1215/107';

    // Terms
        Url_1214_101_Terms_FetchAllForClient                         = this.BaseUrl_shopify2 + '1214/101';
        Url_1214_102_Terms_FetchActiveForClient                      = this.BaseUrl_shopify2 + '1214/102';
        Url_1214_103_Terms_AddOrUpdateForClient                      = this.BaseUrl_shopify2 + '1214/103';
        Url_1214_104_Terms_AddUpdateForCampus                        = this.BaseUrl_shopify2 + '1214/104';
        Url_1214_105_Terms_FetchAllActiveInactiveAndPendingForCampus    = this.BaseUrl_shopify2 + '1214/105';
        Url_1214_106_Terms_Fetch_Active_by_CampusSessionClassSectionID  = this.BaseUrl_shopify2 + '1214/106';

        Url_1214_108_Terms_FetchExistingCombinationsOnly_ClassSectionsTerms         = this.BaseUrl_shopify2 + '1214/108';

        Url_1214_109_Terms_Fetch_ExistingPending_Terms_of_a_ClassSection            = this.BaseUrl_shopify2 + '1214/109';
        Url_1214_110_Fetch_Active_Terms_Of_a_Campus_For_Bulk_Alotment               = this.BaseUrl_shopify2 + '1214/110';
        Url_1214_111_Terms_AddOrUpdate_ClassSectionsTermsVm                         = this.BaseUrl_shopify2 + '1214/111';
         

        
    // Wings
        Url_Wings_FetchAllForClient                         = this.BaseUrl_shopify2 + 'Wings/FAllFCL';
        Url_Wings_FetchActiveForClient                      = this.BaseUrl_shopify2 + 'Wings/FAFCL';
        Url_Wings_AddOrUpdateForClient                      = this.BaseUrl_shopify2 + 'Wings/AUFCL';
        Url_Wings_AddUpdateForCampus                        = this.BaseUrl_shopify2 + 'Wings/AUFC';
        Url_Wings_FetchAllActiveInactiveAndPendingForCampus = this.BaseUrl_shopify2 + 'Wings/FAAIAPFC';

    // Students
        Url_Student_1012_101_AddOrUpdate                        = this.BaseUrl_shopify2 + '1012/101';
        Url_Student_1012_102_FetchAllByClassSectionID           = this.BaseUrl_shopify2 + '1012/102';
        Url_Student_1012_103_FetchSingleStudentByStudentID      = this.BaseUrl_shopify2 + '1012/103';
        Url_Student_1012_104_FetchAllBy_FamilyID                = this.BaseUrl_shopify2 + '1012/104';
        Url_Student_1012_105_Is_This_StudentCode_Available      = this.BaseUrl_shopify2 + '1012/105';
        Url_Student_1012_106_Shift_FromAny_ToAny                = this.BaseUrl_shopify2 + '1012/106';
        Url_Student_1012_107_Promote_FromAny_ToAny              = this.BaseUrl_shopify2 + '1012/107';
        Url_Student_1012_108_Fetch_All_Students_By_SessionID    = this.BaseUrl_shopify2 + '1012/108';
        Url_1012_109_Fetch_Students_of_entire_Campus = this.BaseUrl_shopify2 + '1012/109';

    // Settings
                Url_1024_101_fetch_ExistingPending_All_Grid_Value   = this.BaseUrl_shopify2 + '1024/101';
                Url_1024_102_SaveUpdate_All_Grid_Value              = this.BaseUrl_shopify2 + '1024/102';
                
                Url_1024_111_fetch_ExistingPending_vmSettingsAdminNumValues    = this.BaseUrl_shopify2 + '1024/111';
                Url_1024_112_SaveUpdate_vmSettingsAdminNumValues               = this.BaseUrl_shopify2 + '1024/112';
    
        // Fee Tenures
            Url_1007_101_SaveUpdate_vmFeeTenure         = this.BaseUrl_shopify2 + '1007/101';
            Url_1007_102_Fetch_All_vmFeeTenure          = this.BaseUrl_shopify2 + '1007/102';
            Url_1007_103_Fetch_Active_vmFeeTenure       = this.BaseUrl_shopify2 + '1007/103';
             Url_1007_104_Fetch_ExistingPending_vmFeeTenureWiseValues_NumSettings       = this.BaseUrl_shopify2 + '1007/104';
             Url_1007_105_SaveUpdate_ExistingPending_vmFeeTenureWiseValues_NumSettings  = this.BaseUrl_shopify2 + '1007/105';
            Url_1007_106_vmFeeDetails_ClientLevel_SaveUpdate                            = this.BaseUrl_shopify2 + '1007/106';
            Url_1007_107_vmFeeDetails_ClientLevel_FetchAll                              = this.BaseUrl_shopify2 + '1007/107';
            Url_1007_108_vmFeeDetails_CampusSessionLevel_FetchExistingPending           = this.BaseUrl_shopify2 + '1007/108';
            Url_1007_109_vmFeeDetails_CampusSessionLevel_UpdateExistingPending          = this.BaseUrl_shopify2 + '1007/109';
            Url_1007_110_vmFeeDetails_CampusSessionLevel_FetchActiveOnly                = this.BaseUrl_shopify2 + '1007/110';

        // FeeItems
            // Class-Level
            Url_1007_111_vmFeeItems_Entries_ClassLevel_Fetch_RangeWise_All                = this.BaseUrl_shopify2 + '1007/111';
            Url_1007_112_vmFeeItems_Entries_ClassLevel_Fetch_RangeWise_ActiveOnly         = this.BaseUrl_shopify2 + '1007/112';
            Url_1007_113_vmFeeItems_Entries_ClassLevel_AddOrUpdate_RangeWise              = this.BaseUrl_shopify2 + '1007/113';

            //Section-Level
            Url_1007_114_vmFeeItems_Entries_Section_Level_Fetch_RangeWise_All                = this.BaseUrl_shopify2 + '1007/114';
            Url_1007_115_vmFeeItems_Entries_Section_Level_Fetch_RangeWise_ActiveOnly         = this.BaseUrl_shopify2 + '1007/115';
            Url_1007_116_vmFeeItems_Entries_Section_Level_AddOrUpdate_RangeWise              = this.BaseUrl_shopify2 + '1007/116';

            //Student-Level
            Url_1007_117_vmFeeItems_Entries_Student_Level_Fetch_RangeWise_All                = this.BaseUrl_shopify2 + '1007/117';
            Url_1007_118_vmFeeItems_Entries_Student_Level_Fetch_RangeWise_ActiveOnly         = this.BaseUrl_shopify2 + '1007/118';
            Url_1007_119_vmFeeItems_Entries_Student_Level_AddOrUpdate_RangeWise              = this.BaseUrl_shopify2 + '1007/119';
            Url_1007_120_Fetch_Fee_Compile_ManyStudents_ManyTenures                          = this.BaseUrl_shopify2 + '1007/120';
            Url_1007_121_Fetch_Fee_Compiled_ManyStudents_SingleTenure                        = this.BaseUrl_shopify2 + '1007/121';
            Url_1007_122_Fetch_Compiled_Fee_by_SingleSectionID_n_SingleTenureID_Pending      = this.BaseUrl_shopify2 + '1007/122';
            Url_1007_123_GenerateChallan_Using_StudentIDs_n_TenureIDs_For_Compiled_Fee       = this.BaseUrl_shopify2 + '1007/123';
            Url_1007_124_Fetch_Sub_Challans_By_StuIDs_SingleTenureID                         = this.BaseUrl_shopify2 + '1007/124';
            Url_1007_125_Compiled_Fee_Cancel                                                 = this.BaseUrl_shopify2 + '1007/125';
            Url_1007_126_Cancel_the_Selected_Challans                                        = this.BaseUrl_shopify2 + '1007/126';
            Url_1007_127_Fetch_Siblings_Discount_Settings                                    =  this.BaseUrl_shopify2 + '1007/127';
            Url_1007_128_SaveUpdate_Siblings_Discount_Settings                               =  this.BaseUrl_shopify2 + '1007/128';
            Url_1007_129_Query_Fee_SubChallan_Reverse_the_Paid_SubChallans                   =  this.BaseUrl_shopify2 + '1007/129';
            Url_1007_130_Get_All_FeeItems_Of_Single_tenure_Via_CompiledFeeID                 =  this.BaseUrl_shopify2 + '1007/130';
            Url_1007_140_Bulk_Challan_Deposit                                                = this.BaseUrl_shopify2 + '1007/140';

            //_130_Get_All_FeeItems_Of_Single_tenure_Via_CompiledFeeID
            //


    

    // Rights
        //   Fetch-rights (of any Level)
        URL_1008_101_Rights_Fetch_ExistingPending_For_Any_Level = this.BaseUrl_shopify2 + '1008/101';
        URL_1008_102_Level_CampusSession_FetchExistingPendingRights = this.BaseUrl_shopify2 + '1008/102';
        URL_1008_103_Level_CampusSessionClass_FetchExistingPendingRights = this.BaseUrl_shopify2 + '1008/103';
        URL_1008_104_Level_CampusSessionClassSection_FetchExistingPendingRights = this.BaseUrl_shopify2 + '1008/104';
        URL_1008_105_Level_CampusSessionClassSectionTerm_FetchExistingPendingRights = this.BaseUrl_shopify2 + '1008/105';
        URL_1008_106_Level_CampusSessionClassSectionTermSubject_FetchExistingPendingRights = this.BaseUrl_shopify2 + '1008/106';
        
        URL_1008_107_SaveUpdate_Rights_In_Bulk = this.BaseUrl_shopify2 + '1008/107';

        // update Rights (of any Level)
        URL_1008_111_SaveUpdateRights_For_any_Level = this.BaseUrl_shopify2 + '1008/111';
        
        URL_1008_112_Level_CampusSession_SaveUpdateRights = this.BaseUrl_shopify2 + '1008/112';
        URL_1008_113_Level_CampusSessionClass_SaveUpdateRights = this.BaseUrl_shopify2 + '1008/113';
        URL_1008_114_Level_CampusSessionClassSection_SaveUpdateRights = this.BaseUrl_shopify2 + '1008/114';
        URL_1008_115_Level_CampusSessionClassSectionTerm_SaveUpdateRights = this.BaseUrl_shopify2 + '1008/115';
        URL_1008_116_Level_CampusSessionClassSectionTermSubject_SaveUpdateRights = this.BaseUrl_shopify2 + '1008/116';


    //Reports
    URL_1220_101_Save_Update_Default_Reports                = this.BaseUrl_shopify2 + '1220/101';
    URL_1220_102_Fetch_Default_Reports_Existing_n_Pending   = this.BaseUrl_shopify2 + '1220/102';


    //Accounts
    //101
    //102
    URL_1014_103_SaveUpdate_SingleAccount                = this.BaseUrl_shopify2 + '1014/103';
    URL_1014_104_ChartOfAccounts_FetchAll                = this.BaseUrl_shopify2 + '1014/104';
    URL_1014_105_Accounts_Transactions_De_Cr_Submit      = this.BaseUrl_shopify2 + '1014/105';
    URL_1014_106_IsThisAccountNumberAvailable            = this.BaseUrl_shopify2 + '1014/106';
    
    URL_1014_107_Accounts_Ledger_Level_4                                = this.BaseUrl_shopify2 + '1014/107';
    URL_1014_108_Accounts_Ledger_Level_3                                = this.BaseUrl_shopify2 + '1014/108';
    URL_1014_109_Accounts_Ledger_Level_2                                = this.BaseUrl_shopify2 + '1014/109';
    URL_1014_110_Accounts_Ledger_Level_1                                = this.BaseUrl_shopify2 + '1014/110';
    
    URL_1014_111_Accounts_TreeView_Fetch                                = this.BaseUrl_shopify2 + '1014/111';
    URL_1014_112_Create_Student_Adv_Fee_Acc                             = this.BaseUrl_shopify2 + '1014/112';
    URL_1014_113_Deposit_Challan_Screen_Data_to_Get_From_Api            = this.BaseUrl_shopify2 + '1014/113';
    URL_1014_114_Post_Data_from_Deposit_Challan_Screen                  = this.BaseUrl_shopify2 + '1014/114';
    URL_1014_115_Fetch_Top_Level_Accounts_Both_ActiveInactive           = this.BaseUrl_shopify2 + '1014/115';
    URL_1014_116_Fetch_Top_Level_Accounts_Either_ActiveOrInactive       = this.BaseUrl_shopify2 + '1014/116';
    URL_1014_117_Fetch_SubAccounts_By_PID_BothActiveInactive            = this.BaseUrl_shopify2 + '1014/117';
    URL_1014_118_Fetch_SubAccounts_By_PID_Either_ActiveOrInactive       = this.BaseUrl_shopify2 + '1014/118';
    URL_1014_119_Fetch_All_SubAcc_By_PID_ActiveOnly_LinkedToStu         = this.BaseUrl_shopify2 + '1014/119';
    URL_1014_120_Fetch_All_SubAcc_By_PID_ActiveOnly_LinkedToStaff       = this.BaseUrl_shopify2 + '1014/120';
    URL_1014_121_Fetch_or_Create_Linked_Acc_using_PID_n_Staff_or_Stu_ID = this.BaseUrl_shopify2 + '1014/121';
    URL_1014_122_Fetch_All_Transaction_Accounts_of_a_Student_Or_Staff   = this.BaseUrl_shopify2 + '1014/122';

    URL_1014_123_Fetch_All_Non_SystemGenerated_Accs_ActiveOnly =  this.BaseUrl_shopify2 + '1014/123';
    URL_1014_124_Fetch_All_Chart_Of_Accounts_Masked =  this.BaseUrl_shopify2 + '1014/124';
    URL_1014_125_Get_SAS_to_Download_Transaction_Receipt  =  this.BaseUrl_shopify2 + '1014/125';
    URL_1014_126_Get_SAS_to_Download_Child_Acc_Summary_via_ParentAccID  =  this.BaseUrl_shopify2 + '1014/126';
    

    //Bank-Details
    URL_1225_101_Bank_Details_SaveUpdate            = this.BaseUrl_shopify2 + '1225/101';
    URL_1225_102_Bank_Details_Fetch_All             = this.BaseUrl_shopify2 + '1225/102';




    //1037
    URL_1037_101_WorkingDays_of_a_Head_Fetch_All             = this.BaseUrl_shopify2 + '1037/101';
    URL_1037_102_WorkingDays_of_a_Head_SaveUpdate             = this.BaseUrl_shopify2 + '1037/102';
    URL_1037_103_WorkingDays_SaveUpdate_In_Bulk             = this.BaseUrl_shopify2 + '1037/103';
    URL_1037_104_Fetch_All_vm_Attendance_Client_Level_Options = this.BaseUrl_shopify2 + '1037/104';
    URL_1037_105_SaveUpdate_vm_Attendance_Client_Level_Options = this.BaseUrl_shopify2 + '1037/105';

    URL_1037_106_Fetch_All_Existing_n_Pending_vm_Attendance_Options_with_Default_weightage_n_personCategoryID = this.BaseUrl_shopify2 + '1037/106';
    URL_1037_107_SaveUpdate_Existing_n_Pending_vm_Attendance_Options_with_Default_weightage_n_personCategoryID = this.BaseUrl_shopify2 + '1037/107';

    URL_1037_108_Fetch_All_Existing_n_Pending_vm_Attendance_Options_with_weightage_n_HeadID = this.BaseUrl_shopify2 + '1037/108';
    URL_1037_109_SaveUpdate_vm_Attendance_Options_with_weightage_n_HeadID = this.BaseUrl_shopify2 + '1037/109';

    URL_1037_110_Attendance_Marking_Fetch_Students_To_Mark_Attendance =  this.BaseUrl_shopify2 + '1037/110';
    URL_1037_111_Attendance_Marking_Submit_Student_Attendance =  this.BaseUrl_shopify2 + '1037/111';
    URL_1037_112_Fetch_vm_Attendance_Options_with_weightage_n_HeadID_of_entireCampus_for_localData =  this.BaseUrl_shopify2 + '1037/112';
    URL_1037_113_Fetch_Attendance_View_Either_Good_Or_Bad_Att_Of_Entire_Class =  this.BaseUrl_shopify2 + '1037/113';

} 
