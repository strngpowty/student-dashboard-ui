const Support = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Don't see your test here?</h3>
      <p className="text-gray-600 mb-4">
        If you're missing an exam or experiencing any issues, please contact our support team for assistance.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-sm">
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default Support;