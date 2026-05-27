// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../services/SDBaseService'; //_splitter_
import { TracerService } from '../services/TracerService'; //_splitter_
import log from '../utils/Logger'; //_splitter_
import { GenericRDBMSOperations } from '../utils/ndefault-sql/ExecuteSql/GenericRDBMSOperations'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class get_accident_details {
  private sdService = new SDBaseService();
  private tracerService = new TracerService();
  private app;
  private serviceBasePath: string;
  private generatedMiddlewares: Object;
  private serviceName: string;

  private globalTimers: any;
  private constructor(
    app,
    generatedeMiddlewares,
    routeCall,
    middlewareCall,
    globalTimers
  ) {
    this.serviceName = 'get_accident_details';
    this.app = app;
    this.serviceBasePath = this.app.settings.base;
    this.generatedMiddlewares = generatedeMiddlewares;
    this.globalTimers = globalTimers;
  }

  static getInstance(
    app?,
    generatedeMiddlewares?,
    routeCall?,
    middlewareCall?,
    globalTimers?
  ) {
    if (!instance) {
      instance = new get_accident_details(
        app,
        generatedeMiddlewares,
        routeCall,
        middlewareCall,
        globalTimers
      );
    }
    instance.mountCalls(routeCall, middlewareCall);
    return instance;
  }

  private mountCalls(routeCall, middlewareCall) {
    if (routeCall) {
      this.mountAllPaths();
      this.mountAllListeners();
    }
    if (middlewareCall) {
      this.generatedMiddlewares[this.serviceName] = {};
      this.mountAllMiddlewares();
      this.mountTimers();
    }
  }

  async mountAllListeners() {
    //append_listeners
  }

  async mountTimers() {
    //appendnew_flow_get_accident_details_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: get_accident_details');
    //appendnew_flow_get_accident_details_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: get_accident_details');

    this.app['get'](
      `${this.serviceBasePath}/accident`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_cewDzVDATAytuH6w(bh, parentSpanInst);
          //appendnew_next_sd_c9PtxX2w51uL1507
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_c9PtxX2w51uL1507');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_get_accident_details_HttpIn
  }
  //   service flows_get_accident_details

  //appendnew_flow_get_accident_details_start

  async sd_cewDzVDATAytuH6w(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_cewDzVDATAytuH6w',
      parentSpanInst
    );
    try {
      bh.local.query = `SELECT 
    -- Claim Details
    f.claimant_national_id AS "claimantNationalId",
    f.claimant_name AS "claimantName",
    f.mobile_number AS "mobileNumber",
    f.iban AS "iban",
    f.email AS "email",
    f.submitted_at AS "submittedAt",

    -- Accident Info
    a.case_number AS "accidentNumber",
    a.call_date AS "accidentDate",
    a.location AS "location",
    a.location_coordinates AS "coordinates",
    a.city AS "city",
    a.surveyor_name AS "surveyor",
    a.accident_description AS "description",

    -- Party 1 (claimant)
    p1.name AS "party1Name",
    p1.liability AS "party1Liability",
    p1.car_make AS "party1VehicleManufacturer",
    p1.car_model AS "party1VehicleModel",
    p1.plate_no AS "party1PlateNumber",
    p1.national_id AS "party1NationalId",
    p1.sequence_number AS "vehicleSequence",
    pi1.policy_number AS "party1PolicyNumber",
    pi1.policy_expiry_date AS "party1PolicyExpiryDate",
    pi1.ic_english_name AS "party1InsuranceCompany",

    -- Party 2
    p2.name AS "party2Name",
    p2.liability AS "party2Liability",
    p2.car_make AS "party2VehicleManufacturer",
    p2.car_model AS "party2VehicleModel",
    p2.plate_no AS "party2PlateNumber",
    p2.national_id AS "party2NationalId",
    pi2.policy_number AS "party2PolicyNumber",
    pi2.policy_expiry_date AS "party2PolicyExpiryDate",
    pi2.ic_english_name AS "party2InsuranceCompany"

FROM accidents a

-- Party 1 (claimant - nationalId i caseNumber)
JOIN accident_parties p1 ON a.case_number = p1.case_number 
    AND p1.national_id = '${bh.input.query.nationalId}'

JOIN party_insurance pi1 ON p1.sequence_number = pi1.sequence_number

-- Party 2 
JOIN accident_parties p2 ON a.case_number = p2.case_number 
    AND p2.national_id != '${bh.input.query.nationalId}'

JOIN party_insurance pi2 ON p2.sequence_number = pi2.sequence_number

-- FNOL submission
LEFT JOIN fnol_submissions f ON a.case_number = f.accident_number
    AND p1.national_id::VARCHAR = f.claimant_national_id

WHERE a.case_number = '${bh.input.query.accidentNumber}'
AND p1.national_id = '${bh.input.query.nationalId}'`;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_NdLu1jdzK6E6gYv8(bh, parentSpanInst);
      //appendnew_next_sd_cewDzVDATAytuH6w
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_cewDzVDATAytuH6w',
        spanInst,
        'sd_cewDzVDATAytuH6w'
      );
    }
  }

  async sd_NdLu1jdzK6E6gYv8(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_NdLu1jdzK6E6gYv8',
      parentSpanInst
    );
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_yoN4ho2PiMhoUiqx'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = [];
      params = params ? params : [];
      bh.queryResults = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        bh.local.query,
        params
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_ZKjnG2or0JKAia5M(bh, parentSpanInst);
      //appendnew_next_sd_NdLu1jdzK6E6gYv8
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_NdLu1jdzK6E6gYv8',
        spanInst,
        'sd_NdLu1jdzK6E6gYv8'
      );
    }
  }

  async sd_ZKjnG2or0JKAia5M(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_ZKjnG2or0JKAia5M',
      parentSpanInst
    );
    try {
      bh.local.status = 200;
      const queryResults = bh.queryResults[0];
      bh.local.results = {
        claimant: {
          claimantNationalId: queryResults.claimantNationalId,
          claimantName: queryResults.claimantName,
          mobileNumber: queryResults.mobileNumber,
          iban: queryResults.iban,
          email: queryResults.email,
          submittedAt: queryResults.submittedAt,
        },
        accident: {
          accidentNumber: queryResults.accidentNumber,
          accidentDate: queryResults.accidentDate,
          location: queryResults.location,
          coordinates: queryResults.coordinates,
          city: queryResults.city,
          surveyor: queryResults.surveyor,
          description: queryResults.description,
          vehicleSequence: queryResults.vehicleSequence,
        },
        party1: {
          name: queryResults.party1Name,
          liability: queryResults.party1Liability,
          vehicleManufacturer: queryResults.party1VehicleManufacturer,
          vehicleModel: queryResults.party1VehicleModel,
          plateNumber: queryResults.party1PlateNumber,
          nationalId: queryResults.party1NationalId,
          policyNumber: queryResults.party1PolicyNumber,
          policyExpiryDate: queryResults.party1PolicyExpiryDate,
          insuranceCompany: queryResults.party1InsuranceCompany,
        },
        party2: {
          name: queryResults.party2Name,
          liability: queryResults.party2Liability,
          vehicleManufacturer: queryResults.party2VehicleManufacturer,
          vehicleModel: queryResults.party2VehicleModel,
          plateNumber: queryResults.party2PlateNumber,
          nationalId: queryResults.party2NationalId,
          policyNumber: queryResults.party2PolicyNumber,
          policyExpiryDate: queryResults.party2PolicyExpiryDate,
          insuranceCompany: queryResults.party2InsuranceCompany,
        },
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_b1RV7GTCRvcX6pq6(bh, parentSpanInst);
      //appendnew_next_sd_ZKjnG2or0JKAia5M
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_ZKjnG2or0JKAia5M',
        spanInst,
        'sd_ZKjnG2or0JKAia5M'
      );
    }
  }

  async sd_b1RV7GTCRvcX6pq6(bh, parentSpanInst) {
    try {
      bh.web.res.status(bh.local.status).send(bh.local.results);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_b1RV7GTCRvcX6pq6');
    }
  }

  async sd_jwnflDDypZoMiDzP(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_jwnflDDypZoMiDzP',
      parentSpanInst
    );
    try {
      bh.local.status = 500;
      bh.local.results = { error: 'Internal error' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_b1RV7GTCRvcX6pq6(bh, parentSpanInst);
      //appendnew_next_sd_jwnflDDypZoMiDzP
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_jwnflDDypZoMiDzP',
        spanInst,
        'sd_jwnflDDypZoMiDzP'
      );
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(
    bh,
    e,
    src,
    parentSpanInst?,
    functionName?
  ): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    bh.errorFunName = functionName;
    this.tracerService.sendData(parentSpanInst, bh, true);
    if (
      false ||
      (await this.sd_TLXTdPgMaIlWGElj(bh, parentSpanInst))
      /*appendnew_next_Catch*/
    ) {
      return bh;
    } else {
      if (bh.web.next) {
        bh.web.next(e);
      } else {
        throw e;
      }
    }
  }
  async sd_TLXTdPgMaIlWGElj(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_jwnflDDypZoMiDzP', 'sd_b1RV7GTCRvcX6pq6'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_jwnflDDypZoMiDzP(bh, parentSpanInst);
    //appendnew_next_sd_TLXTdPgMaIlWGElj
    return true;
  }
  //appendnew_flow_get_accident_details_Catch
}
