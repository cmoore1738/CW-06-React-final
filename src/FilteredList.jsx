import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value.trim().toLowerCase()
        });
    }

    onFilter = (eventKey) => {
        this.setState({
            type: eventKey
        });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

        const matchesType = this.state.type === "All"
            || item.type === this.state.type;

        return matchesSearch && matchesType;
    }

    render() {
        return (
            <div className="filtered-list">
                <input
                    type="text"
                    placeholder="Search produce..."
                    onChange={this.onSearch}
                />

                <DropdownButton
                    id="produce-type"
                    title="Filter"
                    onSelect={this.onFilter}
                >
                    <MenuItem eventKey="All">All</MenuItem>
                    <MenuItem eventKey="Fruit">Fruit</MenuItem>
                    <MenuItem eventKey="Vegetable">
                        Vegetables
                    </MenuItem>
                </DropdownButton>

                <List items={
                    this.props.items.filter(this.filterItem)
                } />
            </div>
        );
    }
}

export default FilteredList;