function AddProductForm() {
  return (
    <form className="space-y-3 mt-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="name">Product Name</label>
        <input
          type="text"
          placeholder="phone"
          id="name"
          name="name"
          className="rounded border px-2 py-1"
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="imageUrl">Image url</label>
        <input
          type="text"
          placeholder="https://example.com"
          className="rounded border px-2 py-1"
          id="imageUrl"
          name="imageUrl"
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="weight">Weight</label>
        <input
          type="text"
          placeholder="200g"
          className="rounded border px-2 py-1"
          required
        />
      </div>
      <div className="flex gap-3 justify-center">
        <button
          type="reset"
          className="rounded border px-3 py-1 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded border px-3 py-1 bg-green-500 hover:bg-green-700 cursor-pointer"
        >
          Confirm
        </button>
      </div>
    </form>
  );
}

export default AddProductForm;
