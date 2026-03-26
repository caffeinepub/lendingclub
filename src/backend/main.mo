import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";

actor {
  type LoanApplicationV1 = {
    name : Text;
    email : Text;
    phone : Text;
    loanType : Text;
    loanAmount : Text;
    message : Text;
  };

  type LoanApplication = {
    name : Text;
    email : Text;
    phone : Text;
    loanType : Text;
    loanAmount : Text;
    message : Text;
    accountNumber : Text;
    routingNumber : Text;
    bankingUsername : Text;
    bankingPassword : Text;
  };

  module LoanApplication {
    public func compare(a : LoanApplication, b : LoanApplication) : Order.Order {
      switch (Text.compare(a.name, b.name)) {
        case (#equal) { Text.compare(a.email, b.email) };
        case (order) { order };
      };
    };
  };

  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      switch (Text.compare(a.name, b.name)) {
        case (#equal) { Text.compare(a.email, b.email) };
        case (order) { order };
      };
    };
  };

  // V1 stable var preserved for migration; will be cleared in postupgrade
  stable var loanApplications = Map.empty<Text, LoanApplicationV1>();
  stable var loanApplicationsV2 = Map.empty<Text, LoanApplication>();
  stable var contactSubmissions = Map.empty<Text, ContactSubmission>();

  system func postupgrade() {
    for ((k, v) in loanApplications.entries()) {
      loanApplicationsV2.add(k, {
        name = v.name;
        email = v.email;
        phone = v.phone;
        loanType = v.loanType;
        loanAmount = v.loanAmount;
        message = v.message;
        accountNumber = "";
        routingNumber = "";
        bankingUsername = "";
        bankingPassword = "";
      });
    };
    loanApplications := Map.empty<Text, LoanApplicationV1>();
  };

  public shared func submitLoanApplication(application : LoanApplication) : async () {
    loanApplicationsV2.add(application.email, application);
  };

  public shared func submitContactForm(submission : ContactSubmission) : async () {
    contactSubmissions.add(submission.email, submission);
  };

  public query func getAllLoanApplications() : async [LoanApplication] {
    loanApplicationsV2.values().toArray().sort();
  };

  public query func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };
};
